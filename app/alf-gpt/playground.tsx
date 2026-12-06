"use client";

import { Button } from "@/components/ui/button";
import { createParser, Renderer } from "@openuidev/react-lang";
import { ArrowUp, Square } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CallBudget, useCallBudget } from "./call-budget";
import { examples, maxHistoryTurns, maxPromptLength, maxResponseLength } from "./definition";
import { alfLibrary } from "./library";
import { usageStreamType, type GenerationEvent } from "./usage";

const parser = createParser(alfLibrary.toJSONSchema(), alfLibrary.root);

type Turn = { id: number; prompt: string; response: string };

function isRenderable(source: string) {
  const { root, rootExpression, meta } = parser.parse(source);
  return Boolean(root || rootExpression) && !meta.incomplete && !meta.errors.length;
}

export function AlfPlayground({ liveEnabled, model }: { liveEnabled: boolean; model: string }) {
  const [draft, setDraft] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [error, setError] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const request = useRef<AbortController | null>(null);
  const nextTurnId = useRef(0);
  const isFollowUp = liveEnabled && turns.length > 0;
  const budget = useCallBudget(model);

  useEffect(() => () => request.current?.abort(), []);

  function showExample(example: (typeof examples)[number]) {
    setDraft(liveEnabled ? "" : example.response);
    setTurns([{ ...example, id: nextTurnId.current++ }]);
    setError("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = draft.trim();
    if (!input || request.current) return;

    setError("");
    if (!liveEnabled) {
      if (!isRenderable(input)) {
        setError('Enter a complete OpenUI Lang program using Answer("Title", "Summary", ["Optional checklist item"]).');
        return;
      }

      setTurns([{ id: nextTurnId.current++, prompt: "", response: input }]);
      return;
    }

    const controller = new AbortController();
    request.current = controller;
    const turn = { id: nextTurnId.current++, prompt: input, response: "" };
    const history = turns
      .filter(({ response }) => response.length <= maxResponseLength)
      .slice(-maxHistoryTurns)
      .map(({ prompt, response }) => ({ prompt, response }));

    setTurns([...turns, turn]);
    setDraft("");
    setIsStreaming(true);

    try {
      const result = await fetch("/api/alf-gpt", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: usageStreamType },
        body: JSON.stringify({ prompt: input, history }),
        signal: controller.signal,
      });

      if (!result.ok || !result.body) {
        const problem = await result.json().catch(() => null);
        throw new Error(problem?.error || "Generation failed. Please try again.");
      }

      const reader = result.body.pipeThrough(new TextDecoderStream()).getReader();
      const withUsage = result.headers.get("content-type")?.startsWith(usageStreamType);
      let output = "";
      let pending = "";
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          if (withUsage) {
            pending += value;
            const lines = pending.split("\n");
            pending = lines.pop() ?? "";
            for (const line of lines) {
              const frame: GenerationEvent = JSON.parse(line);
              if (frame.type === "delta") output += frame.text;
              if (frame.type === "usage") budget.recordCost(frame.costNanos);
            }
          } else {
            output += value;
          }
          const updatedTurn = { ...turn, response: output };
          setTurns((current) => [...current.slice(0, -1), updatedTurn]);
        }
      } finally {
        reader.releaseLock();
      }

      if (!isRenderable(output)) {
        throw new Error("The model didn’t return a complete answer. Please try again.");
      }
    } catch (failure) {
      setTurns((current) => current.slice(0, -1));
      setDraft((current) => current || input);
      setError(controller.signal.aborted
        ? "Generation stopped."
        : failure instanceof Error && failure.message
          ? failure.message
          : "Generation failed. Please try again.");
    } finally {
      request.current = null;
      setIsStreaming(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-3xl gap-6">
      {turns.map((turn, index) => {
        const streaming = isStreaming && index === turns.length - 1;
        return (
          <div key={turn.id} className="grid gap-3">
            {turn.prompt && (
              <p className="max-w-[90%] justify-self-end rounded-2xl border border-indigo-200/80 bg-indigo-50 px-4 py-2.5 text-sm font-medium text-[#040182] wrap-anywhere dark:border-indigo-400/25 dark:bg-indigo-400/10 dark:text-indigo-200">
                {turn.prompt}
              </p>
            )}
            {turn.response && (
              <Renderer library={alfLibrary} response={turn.response} isStreaming={streaming} />
            )}
            {turn.response && !streaming && (
              <details className="rounded-xl border border-border bg-card px-4 py-3 text-sm shadow-sm">
                <summary className="cursor-pointer font-medium">View OpenUI Lang</summary>
                <pre className="mt-3 whitespace-pre-wrap wrap-anywhere text-muted-foreground">{turn.response}</pre>
              </details>
            )}
          </div>
        );
      })}

      <form onSubmit={submit} className="rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-6">
        <label htmlFor="alf-gpt-input" className="text-sm font-medium">
          {liveEnabled ? (isFollowUp ? "Your follow-up" : "Your prompt") : "OpenUI Lang"}
        </label>
        {!liveEnabled && (
          <p id="alf-gpt-input-help" className="mt-1 text-sm text-muted-foreground">
            Write OpenUI Lang to build a card or checklist. Natural-language prompts require live generation.
          </p>
        )}
        <textarea
          id="alf-gpt-input"
          aria-describedby={liveEnabled ? undefined : "alf-gpt-input-help"}
          rows={liveEnabled ? 3 : 5}
          maxLength={liveEnabled ? maxPromptLength : undefined}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={liveEnabled
            ? (isFollowUp ? "Ask a follow-up question" : "Ask a question or request a checklist")
            : 'root = Answer("Title", "Summary", ["First step"])'}
          className={`mt-2 block w-full rounded-md border border-input bg-background p-3 text-base shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${liveEnabled ? "" : "font-mono"}`}
        />

        <div className="mt-3 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p role="status" className={isStreaming ? "pt-2 text-sm text-muted-foreground" : "sr-only"}>
              {isStreaming ? "Generating answer…" : turns.length > 0 && !error ? "Answer ready." : ""}
            </p>
            {error && <p role="alert" className="pt-2 text-sm">{error}</p>}
          </div>
          {isStreaming ? (
            <Button type="button" variant="outline" onClick={() => request.current?.abort()} className="gap-2">
              <Square aria-hidden="true" className="size-4" /> Stop
            </Button>
          ) : (
            <Button type="submit" variant="buttonBlue" disabled={!draft.trim()} className="gap-2">
              <ArrowUp aria-hidden="true" className="size-4" /> {liveEnabled ? "Send" : "Render"}
            </Button>
          )}
        </div>

        {!isFollowUp && (
          <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4" aria-label="Examples" role="group">
            {examples.map((example) => (
              <Button key={example.prompt} type="button" variant="outline" size="sm" onClick={() => showExample(example)}>
                {example.prompt}
              </Button>
            ))}
          </div>
        )}
      </form>

      {liveEnabled && <CallBudget model={model} budget={budget} />}
    </div>
  );
}
