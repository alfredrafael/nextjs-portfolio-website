import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface AccordionProps
  extends Omit<ComponentPropsWithoutRef<"details">, "title" | "children"> {
  title: ReactNode;
  children: ReactNode;
}

/** Native, keyboard-accessible disclosure using the shared accordion styles. */
export function Accordion({
  title,
  children,
  className,
  ...props
}: AccordionProps) {
  return (
    <details {...props} className={cn("sca-accordion", className)}>
      <summary className="sca-accordion__title">
        <span>{title}</span>
      </summary>
      <div>{children}</div>
    </details>
  );
}
