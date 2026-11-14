"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export interface ScrollHighlightProps extends ComponentPropsWithoutRef<"span"> {
  /** Percentage of viewport height at which the highlight activates (0–100). */
  trigger?: number;
  /** Keep the highlight active after it is first revealed. */
  once?: boolean;
}

export function ScrollHighlight({
  children,
  trigger = 65,
  once = false,
  className,
  ...props
}: ScrollHighlightProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;
    let revealed = false;
    const threshold = Number.isFinite(trigger)
      ? Math.max(0, Math.min(100, trigger))
      : 65;

    const update = () => {
      frame = 0;
      if (once && revealed) return;

      const rect = element.getBoundingClientRect();
      const active =
        element.getClientRects().length > 0 &&
        rect.top <= (window.innerHeight * threshold) / 100 &&
        rect.bottom >= 0;
      element.classList.toggle("apsh-is-active", active);
      revealed = active;
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    // Recheck when surrounding content changes or an accordion opens/closes.
    const observer = new MutationObserver(scheduleUpdate);
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("toggle", scheduleUpdate, true);
    scheduleUpdate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      document.removeEventListener("toggle", scheduleUpdate, true);
    };
  }, [trigger, once]);

  return (
    <span
      {...props}
      ref={ref}
      className={cn("apsh-highlight", className)}
      data-apsh-managed="react"
    >
      {children}
    </span>
  );
}

export default ScrollHighlight;
