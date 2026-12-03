"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

interface AccordionContextValue {
  openValue: string | null;
  toggleValue: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null);
const AccordionItemContext = React.createContext<{ value: string } | null>(null);

interface AccordionProps {
  defaultValue?: string | null;
  className?: string;
  children: React.ReactNode;
}

function Accordion({
  defaultValue = null,
  className,
  children,
}: AccordionProps) {
  const [openValue, setOpenValue] = React.useState<string | null>(defaultValue);

  const toggleValue = React.useCallback((value: string) => {
    setOpenValue((prev) => (prev === value ? null : value));
  }, []);

  return (
    <AccordionContext.Provider value={{ openValue, toggleValue }}>
      <div data-slot="accordion" className={cn("flex flex-col gap-3", className)}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

interface AccordionItemProps {
  value: string;
  className?: string;
  children: React.ReactNode;
}

function AccordionItem({ value, className, children }: AccordionItemProps) {
  return (
    <AccordionItemContext.Provider value={{ value }}>
      <div
        data-slot="accordion-item"
        className={cn(
          "overflow-hidden rounded-xl border border-[#7898C7]/25 bg-white transition-colors",
          className
        )}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

interface AccordionTriggerProps {
  className?: string;
  children: React.ReactNode;
}

function AccordionTrigger({ className, children }: AccordionTriggerProps) {
  const accordion = React.useContext(AccordionContext);
  const item = React.useContext(AccordionItemContext);

  if (!accordion || !item) {
    throw new Error("AccordionTrigger must be used inside AccordionItem");
  }

  const isOpen = accordion.openValue === item.value;

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={`accordion-content-${item.value}`}
      id={`accordion-trigger-${item.value}`}
      onClick={() => accordion.toggleValue(item.value)}
      className={cn(
        "flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-[#172B4D] transition-colors hover:bg-[#F5F6F8]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#345C9C] focus-visible:ring-inset sm:px-6 sm:py-5 sm:text-base",
        className
      )}
    >
      <span>{children}</span>
      <ChevronDown
        aria-hidden="true"
        strokeWidth={1.75}
        className={cn(
          "size-5 shrink-0 text-[#345C9C] transition-transform duration-200",
          isOpen && "rotate-180"
        )}
      />
    </button>
  );
}

interface AccordionContentProps {
  className?: string;
  children: React.ReactNode;
}

function AccordionContent({ className, children }: AccordionContentProps) {
  const accordion = React.useContext(AccordionContext);
  const item = React.useContext(AccordionItemContext);

  if (!accordion || !item) {
    throw new Error("AccordionContent must be used inside AccordionItem");
  }

  const isOpen = accordion.openValue === item.value;

  if (!isOpen) return null;

  return (
    <div
      id={`accordion-content-${item.value}`}
      role="region"
      aria-labelledby={`accordion-trigger-${item.value}`}
      className={cn(
        "border-t border-[#7898C7]/20 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-[#172B4D]/75 sm:px-6 sm:text-[15px]",
        className
      )}
    >
      {children}
    </div>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
