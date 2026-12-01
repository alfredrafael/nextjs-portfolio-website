"use client";

import type { ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";
import CloseBtn from "./icons/closeBtn";
import { Button } from "./ui/button";

export default function Modal({
  children,
  title,
  showFooter = true,
  className,
}: {
  children: ReactNode;
  title: string;
  showFooter?: boolean;
  className?: string;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/40" />
      <Dialog.Content
        aria-modal="true"
        aria-describedby={undefined}
        className={cn(
          "fixed top-1/2 left-1/2 z-[60] flex max-h-[85dvh] w-[calc(100%_-_1.5rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 flex-col rounded-xl border border-accent-foreground/25 p-6 pt-4 shadow-2xl md:px-8",
          className ?? "bg-linear-to-b from-accent to-background",
        )}
      >
        <div className="mb-3 flex items-start justify-between gap-4 border-b border-accent-foreground/20 pb-3">
          <Dialog.Title className="font-serif text-lg text-accent-foreground md:text-xl">
            {title}
          </Dialog.Title>
          <Dialog.Close
            aria-label="Close dialog"
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span aria-hidden="true">
              <CloseBtn className="size-5" />
            </span>
          </Dialog.Close>
        </div>
        <div
          className={
            showFooter
              ? "modal-scrollbar min-h-0 flex-1 overflow-auto border-b pr-2 pb-4 text-base leading-8 text-accent-foreground"
              : "modal-scrollbar min-h-0 flex-1 overflow-auto p-1 text-accent-foreground"
          }
        >
          {children}
        </div>
        {showFooter && (
          <div className="mt-4 flex justify-end">
            <Dialog.Close asChild>
              <Button variant="outline" size="sm">
                Close
              </Button>
            </Dialog.Close>
          </div>
        )}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
