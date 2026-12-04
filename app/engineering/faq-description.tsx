import type { ReactNode } from "react";

interface FaqDescriptionProps {
  children: ReactNode;
}

export function FaqDescription({ children }: FaqDescriptionProps) {
  return (
    <div className="mt-1 text-base leading-relaxed text-muted-foreground">
      {children}
    </div>
  );
}
