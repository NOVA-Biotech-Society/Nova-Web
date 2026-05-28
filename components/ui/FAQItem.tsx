"use client";

import { useId, useState } from "react";

type FAQItemProps = {
  answer: string;
  question: string;
};

export function FAQItem({ answer, question }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="rounded-[24px] border border-border/80 bg-surface">
      <button
        aria-controls={panelId}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/30 sm:px-6 sm:py-5"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <span>{question}</span>
        <span aria-hidden="true" className="text-2xl font-light text-primary">
          {isOpen ? "−" : "+"}
        </span>
      </button>
      {isOpen ? (
        <div className="border-t border-border/80 px-5 py-4 text-sm leading-7 text-muted sm:px-6 sm:text-base" id={panelId}>
          {answer}
        </div>
      ) : null}
    </div>
  );
}
