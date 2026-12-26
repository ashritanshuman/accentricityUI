"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TestimonialGridSectionProps {
  variant?: "masonry-grid" | "carousel" | "featured-split";
  className?: string;
}

const REVIEWS = [
  {
    author: "Daniel Park",
    role: "CTO, Stackline",
    quote: "Replacing five fragmented UI wrappers with Open UI Library cut our bundle size by 40% while improving keyboard navigation.",
  },
  {
    author: "Amara Okafor",
    role: "Staff Frontend Engineer",
    quote: "The source code matches the live stage 1:1. Copying primitives directly into our Next.js App Router app took minutes.",
  },
  {
    author: "Lucas Meyer",
    role: "Product Designer, Nordik",
    quote: "Light and dark playground previews made cross-theme contrast reviews effortless for our entire design engineering team.",
  },
];

export function TestimonialGridSection({
  variant = "masonry-grid",
  className,
}: TestimonialGridSectionProps) {
  const [index, setIndex] = useState(0);
  const active = REVIEWS[index];

  if (variant === "carousel") {
    return (
      <section aria-label="Customer testimonials carousel" className={cn("w-full rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10", className)}>
        <div className="mx-auto max-w-2xl text-center">
          <Quote className="mx-auto h-7 w-7 text-teal-600" aria-hidden="true" />
          <blockquote className="mt-4 text-lg font-medium leading-relaxed text-zinc-950 sm:text-xl">
            &ldquo;{active.quote}&rdquo;
          </blockquote>
          <p className="mt-4 text-sm font-semibold text-zinc-950">{active.author}</p>
          <p className="text-xs text-zinc-500">{active.role}</p>

          <div className="mt-6 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}
              aria-label="Previous testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 hover:bg-zinc-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % REVIEWS.length)}
              aria-label="Next testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 hover:bg-zinc-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Customer testimonials" className={cn("w-full space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10", className)}>
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-teal-700">Testimonials</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950">Trusted across product teams.</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {REVIEWS.map((r, idx) => (
          <blockquote
            key={r.author}
            className={cn(
              "flex flex-col justify-between rounded-2xl border p-5",
              variant === "featured-split" && idx === 0
                ? "border-zinc-900 bg-zinc-950 text-white"
                : "border-zinc-200 bg-zinc-50/70 text-zinc-800",
            )}
          >
            <div>
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed sm:text-sm">&ldquo;{r.quote}&rdquo;</p>
            </div>
            <footer className="mt-5 text-xs">
              <strong className={variant === "featured-split" && idx === 0 ? "text-white" : "text-zinc-950"}>
                {r.author}
              </strong>
              <span className={cn("block", variant === "featured-split" && idx === 0 ? "text-zinc-400" : "text-zinc-500")}>
                {r.role}
              </span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
