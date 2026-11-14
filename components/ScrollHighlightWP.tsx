"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollHighlightWP() {
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;

    const updateHighlights = () => {
      const items = document.querySelectorAll<HTMLElement>(
        '.apsh-highlight:not([data-apsh-managed="react"])',
      );

      const viewportHeight = window.innerHeight;

      items.forEach((item) => {
        if (
          item.dataset.apshOnce === "yes" &&
          item.classList.contains("apsh-is-active")
        ) {
          return;
        }

        const rawTrigger = Number(item.dataset.apshTrigger ?? 65);

        const trigger = Number.isFinite(rawTrigger)
          ? Math.max(0, Math.min(100, rawTrigger))
          : 65;

        const rect = item.getBoundingClientRect();

        const shouldActivate =
          rect.top <= (viewportHeight * trigger) / 100 && rect.bottom >= 0;

        item.classList.toggle("apsh-is-active", shouldActivate);
      });
    };

    const scheduleUpdate = () => {
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        updateHighlights();
      });
    };

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate);

    // Supports content rendered after initial page load.
    const observer = new MutationObserver(scheduleUpdate);

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);

      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
