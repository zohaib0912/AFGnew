"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cn } from "@/lib/utils";

type AccordionItem = {
  question: string;
  answer: string;
};

export function Accordion({
  items,
  variant = "cards",
}: {
  items: AccordionItem[];
  variant?: "cards" | "boxed";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const cards = variant === "cards";

  return (
    <Stagger
      className={cn(
        cards
          ? "space-y-3"
          : "divide-y divide-border overflow-hidden rounded-xl border border-border bg-card"
      )}
      stagger={0.06}
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;
        const number = String(index + 1).padStart(2, "0");

        return (
          <StaggerItem key={item.question}>
            <div
              className={cn(
                cards &&
                  "rounded-2xl border bg-card transition-[border-color,box-shadow] duration-300",
                cards &&
                  (isOpen
                    ? "border-accent/25 shadow-[0_12px_36px_rgba(11, 31, 58,0.08)]"
                    : "border-border/80 hover:border-accent/20")
              )}
            >
              <button
                type="button"
                id={buttonId}
                className={cn(
                  "flex w-full items-center gap-4 text-left",
                  cards ? "px-5 py-5 sm:px-6" : "px-5 py-5 hover:bg-surface"
                )}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="text-sm font-semibold tabular-nums text-accent">
                  {number}
                </span>
                <span className="flex-1 font-semibold leading-snug text-foreground">
                  {item.question}
                </span>
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                    isOpen
                      ? "border-accent bg-accent text-white"
                      : "border-border bg-background text-accent"
                  )}
                >
                  <Plus
                    className={cn(
                      "h-4 w-4 transition-transform duration-200",
                      isOpen && "rotate-45"
                    )}
                  />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 pl-[3.75rem] leading-relaxed text-muted sm:px-6 sm:pl-[4.25rem]">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
