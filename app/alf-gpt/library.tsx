import { createLibrary, defineComponent } from "@openuidev/react-lang";
import { answerDefinition } from "./definition";

const Answer = defineComponent({
  ...answerDefinition,
  component: ({ props }) => (
    <section className="rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-6">
      <h2 className="wrap-anywhere text-xl font-semibold tracking-tight">{props.title}</h2>
      <p className="mt-3 wrap-anywhere whitespace-pre-line leading-relaxed text-neutral-700 dark:text-muted-foreground">{props.summary}</p>
      {!!props.steps?.length && (
        <ul className="mt-5 grid gap-2">
          {props.steps.map((step, index) => (
            <li key={index}>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border/80 bg-muted/50 px-3 py-2.5">
                <input type="checkbox" className="mt-1 size-4 shrink-0 accent-primary" />
                <span className="min-w-0 wrap-anywhere">{step}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </section>
  ),
});

export const alfLibrary = createLibrary({ components: [Answer], root: "Answer" });
