import { createLibrary, defineComponent } from "@openuidev/lang-core";
import OpenAI from "openai";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  answerDefinition,
  examples,
  maxHistoryTurns,
  maxPromptLength,
  maxResponseLength,
} from "../../alf-gpt/definition";
import {
  defaultModel,
  estimateCostNanos,
  maxCompletionTokens,
  usageStreamType,
  type GenerationEvent,
} from "../../alf-gpt/usage";

const alfLibrary = createLibrary({
  components: [defineComponent({ ...answerDefinition, component: null })],
  root: "Answer",
});

const prompt = z.string().trim().min(1).max(maxPromptLength);
const input = z.object({
  prompt,
  history: z.array(z.object({
    prompt,
    response: z.string().trim().min(1).max(maxResponseLength),
  })).max(maxHistoryTurns).default([]),
});

export async function POST(request: Request) {
  const apiKey = process.env.ALF_GPT_OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Live generation is unavailable." }, { status: 503 });
  }

  const body = input.safeParse(await request.json().catch(() => null));
  if (!body.success) {
    return NextResponse.json({ error: "The prompt or conversation history is invalid." }, { status: 400 });
  }

  try {
    const openai = new OpenAI({ apiKey, timeout: 30_000, maxRetries: 0 });
    const model = process.env.ALF_GPT_OPENAI_MODEL || defaultModel;
    const withUsage = request.headers.get("accept") === usageStreamType;
    const systemPrompt = alfLibrary.prompt({
      preamble: "You are Alf GPT, a concise assistant. Answer the user using an OpenUI Lang answer card. Include checklist items only when the user would benefit from actionable steps.",
      examples: examples.map(({ response }) => response),
    });
    const completion = await openai.chat.completions.create({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        ...body.data.history.flatMap(({ prompt, response }) => [
          { role: "user" as const, content: prompt },
          { role: "assistant" as const, content: response },
        ]),
        { role: "user", content: body.data.prompt },
      ],
      max_completion_tokens: maxCompletionTokens,
      stream: true,
      stream_options: withUsage ? { include_usage: true } : undefined,
    }, { signal: request.signal });

    const encoder = new TextEncoder();
    const chunks = completion[Symbol.asyncIterator]();
    const encode = (event: GenerationEvent) => encoder.encode(JSON.stringify(event) + "\n");

    return new Response(new ReadableStream<Uint8Array>({
      async pull(controller) {
        while (true) {
          const { done, value } = await chunks.next();
          if (done) {
            controller.close();
            return;
          }

          const content = value.choices[0]?.delta.content;
          if (content) {
            controller.enqueue(withUsage ? encode({ type: "delta", text: content }) : encoder.encode(content));
            return;
          }

          if (withUsage && value.usage) {
            const costNanos = estimateCostNanos(model, value.usage);
            if (costNanos !== null) {
              controller.enqueue(encode({ type: "usage", costNanos }));
              return;
            }
          }
        }
      },
      cancel() {
        completion.controller.abort();
      },
    }), {
      headers: {
        "Content-Type": `${withUsage ? usageStreamType : "text/plain"}; charset=utf-8`,
        "Cache-Control": "no-store",
        Vary: "Accept",
      },
    });
  } catch {
    return NextResponse.json({ error: "Generation failed. Please try again." }, { status: 502 });
  }
}
