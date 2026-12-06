"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import { estimateCostNanos, maxCompletionTokens, nanosPerDollar } from "./usage";

const budgetChange = "alf-gpt:budget-change";
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 6,
});

type Ledger = {
  remainingNanos: number | null;
  totalCostNanos: number;
  calls: number;
};

const emptyLedger: Ledger = { remainingNanos: null, totalCostNanos: 0, calls: 0 };
const sessionLedgers = new Map<string, string>();

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(budgetChange, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(budgetChange, onChange);
  };
}

function readSnapshot(key: string) {
  if (sessionLedgers.has(key)) return sessionLedgers.get(key) ?? null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function readLedger(snapshot: string | null): Ledger {
  if (!snapshot) return emptyLedger;
  try {
    const data = JSON.parse(snapshot);
    if (
      (data?.remainingNanos === null || (Number.isSafeInteger(data?.remainingNanos) && data.remainingNanos >= 0)) &&
      Number.isSafeInteger(data.totalCostNanos) && data.totalCostNanos >= 0 &&
      Number.isSafeInteger(data.calls) && data.calls >= 0
    ) return data;
  } catch {
    // Ignore invalid browser storage.
  }
  return emptyLedger;
}

export function useCallBudget(model: string) {
  const key = `alf-gpt:budget:v1:${model}`;
  const snapshot = useSyncExternalStore(subscribe, () => readSnapshot(key), () => null);
  const ledger = readLedger(snapshot);

  function update(transition: (current: Ledger) => Ledger) {
    const next = JSON.stringify(transition(readLedger(readSnapshot(key))));
    try {
      window.localStorage.setItem(key, next);
      sessionLedgers.delete(key);
    } catch {
      sessionLedgers.set(key, next);
    }
    window.dispatchEvent(new Event(budgetChange));
  }

  function setRemainingBudget(dollars: number) {
    update((current) => ({ ...current, remainingNanos: Math.round(dollars * nanosPerDollar) }));
  }

  function recordCost(costNanos: number) {
    if (!Number.isSafeInteger(costNanos) || costNanos <= 0) return;

    update(({ remainingNanos, totalCostNanos, calls }) => ({
      remainingNanos: remainingNanos === null ? null : Math.max(0, remainingNanos - costNanos),
      totalCostNanos: totalCostNanos + costNanos,
      calls: calls + 1,
    }));
  }

  return { ledger, setRemainingBudget, recordCost };
}

export function CallBudget({
  model,
  budget,
}: {
  model: string;
  budget: ReturnType<typeof useCallBudget>;
}) {
  const [amount, setAmount] = useState("");
  const { ledger, setRemainingBudget } = budget;
  const { remainingNanos, calls, totalCostNanos } = ledger;
  const starterCost = estimateCostNanos(model, { prompt_tokens: 2000, completion_tokens: maxCompletionTokens });

  if (starterCost === null) {
    return <p className="text-sm text-muted-foreground">A calls-left estimate is unavailable for {model}.</p>;
  }

  const perCall = calls > 0 ? totalCostNanos / calls : starterCost;
  const callsLeft = remainingNanos === null ? null : Math.floor(remainingNanos / perCall);

  function saveBudget(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const dollars = Number(amount);
    if (!amount || dollars < 0 || !Number.isSafeInteger(Math.round(dollars * nanosPerDollar))) return;
    setRemainingBudget(dollars);
    setAmount("");
  }

  return (
    <section aria-labelledby="alf-gpt-calls-left" className="rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-6">
      <h2 id="alf-gpt-calls-left" className="text-base font-semibold">Estimated API calls left</h2>
      <div aria-live="polite" className="mt-2">
        {callsLeft === null ? (
          <p className="text-sm text-muted-foreground">Enter your remaining OpenAI API budget to see an estimate.</p>
        ) : (
          <p className="text-sm text-muted-foreground">
            <strong className="text-xl text-card-foreground">{callsLeft.toLocaleString("en-US")}</strong> calls
            {" · "}{currency.format((remainingNanos ?? 0) / nanosPerDollar)} budget left
          </p>
        )}
        <p className="mt-1 text-sm text-muted-foreground">
          About {currency.format(perCall / nanosPerDollar)} per call
          {calls ? ` based on ${calls} measured ${calls === 1 ? "call" : "calls"}.` : ` assuming 2,000 input and ${maxCompletionTokens} output tokens.`}
        </p>
      </div>
      <form onSubmit={saveBudget} className="mt-4">
        <label htmlFor="alf-gpt-budget" className="text-sm font-medium">Remaining budget (USD)</label>
        <div className="mt-2 flex flex-wrap gap-2">
          <Input
            id="alf-gpt-budget"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            max="1000000"
            className="w-36"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="5.00"
            required
          />
          <Button type="submit" variant="outline">Update budget</Button>
        </div>
      </form>
      <p className="mt-3 text-sm text-muted-foreground">
        This estimate tracks reported usage in this browser. Canceled calls and other tools can also use credits.{" "}
        <a href="https://platform.openai.com/settings/organization/billing/overview" className="underline underline-offset-2">Check OpenAI billing</a>.
      </p>
    </section>
  );
}
