"use client";

import { createElement, useEffect, useRef, type ReactNode } from "react";

interface FadeInViewProps {
  as?: "article" | "div";
  children: ReactNode;
  className: string;
  index: number;
}

export function FadeInView({ as = "div", children, className, index }: FadeInViewProps) {
  const itemRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const item = itemRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!item || reducedMotion.matches) return;

    const animation = item.animate([{ opacity: 0 }, { opacity: 1 }], {
      delay: index * 100,
      duration: 450,
      easing: "ease-out",
      fill: "backwards",
    });
    animation.pause();
    animation.currentTime = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.2) return;

        observer.disconnect();
        if (reducedMotion.matches) {
          animation.cancel();
        } else {
          animation.play();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(item);
    return () => {
      observer.disconnect();
      animation.cancel();
    };
  }, [index]);

  return createElement(as, { ref: itemRef, className }, children);
}
