"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionFaqSectionProps {
  variant?: "bordered" | "two-column-callout" | "minimal";
  className?: string;
}

const FAQS = [
  {
    q: "Are these components compatible with Next.js App Router & React 19?",
    a: "Yes. Interactive components include 'use client' directives cleanly and pure static sections render natively as Server Components.",
  },
  {
    q: "Do I need a paid subscription to use templates or sections commercially?",
    a: "No. Everything inside Open UI Library is MIT licensed and free to copy, customize, and deploy.",
  },
  {
    q: "How are accessibility and keyboard interactions handled?",
    a: "Every interactive control ships with semantic button/tab/dialog elements, aria-expanded / aria-selected attributes, and focus-visible rings.",
  },
  {
    q: "Can I customize colors and spacing globally?",
    a: "Yes. Update the root CSS variables in globals.css or pass accentColor and Tailwind utility class overrides.",
  },
];

export function AccordionFaqSection({
  variant = "bordered",
  className,
}: AccordionFaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section aria-label="Frequently asked questions" className={cn("w-full rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10", className)}>
      <div className={cn("grid gap-8", variant === "two-column-callout" && "lg:grid-cols-[300px_1fr]")}>
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-teal-700">Support &amp; FAQ</p>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Common questions</h2>
          <p className="text-xs leading-relaxed text-zinc-600">
            Clear answers on integration, licensing, and design customization.
          </p>
        </div>

        <div className="space-y-2.5">
          {FAQS.map((item, idx) => {
            const expanded = openIdx === idx;
            return (
              <div
                key={item.q}
                className={cn(
                  "rounded-2xl transition-colors",
                  variant === "minimal" ? "border-b border-zinc-200 rounded-none" : "border border-zinc-200 bg-zinc-50/40",
                )}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenIdx(expanded ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-medium text-zinc-950"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={cn("h-4 w-4 shrink-0 text-zinc-400 transition-transform", expanded && "rotate-180")} />
                </button>
                {expanded && (
                  <p className="px-4 pb-4 text-xs leading-relaxed text-zinc-600">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
