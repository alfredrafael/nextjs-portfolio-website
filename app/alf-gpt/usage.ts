// Standard text rates in USD per million tokens.
// https://developers.openai.com/api/docs/pricing
const ratesByModel = {
  "gpt-6-luna": { input: 0.10, cached: 0.01, cacheWrite: 0.125, output: 0.50 },
  "gpt-6.1-terra": { input: 1, cached: 0.10, cacheWrite: 1.25, output: 5 },
  "gpt-4.1-mini": { input: 0.40, cached: 0.10, cacheWrite: 0.40, output: 1.60 },
};

export const defaultModel = "gpt-4.1-mini";
export const maxCompletionTokens = 900;
export const usageStreamType = "application/x-ndjson";

export type GenerationEvent =
  | { type: "delta"; text: string }
  | { type: "usage"; costNanos: number };

type TokenUsage = {
  prompt_tokens: number;
  completion_tokens: number;
  prompt_tokens_details?: {
    cached_tokens?: number;
    cache_write_tokens?: number;
  } | null;
};

export const nanosPerDollar = 1_000_000_000;

export function estimateCostNanos(model: string, usage: TokenUsage) {
  const name = model.replace(/-\d{4}-\d{2}-\d{2}$/, "");
  if (!Object.hasOwn(ratesByModel, name)) return null;

  const rates = ratesByModel[name as keyof typeof ratesByModel];
  const cached = usage.prompt_tokens_details?.cached_tokens ?? 0;
  const cacheWrites = usage.prompt_tokens_details?.cache_write_tokens ?? 0;
  const uncached = Math.max(0, usage.prompt_tokens - cached - cacheWrites);

  return Math.round((uncached * rates.input + cached * rates.cached +
    cacheWrites * rates.cacheWrite + usage.completion_tokens * rates.output) * 1_000);
}
