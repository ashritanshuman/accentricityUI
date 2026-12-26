"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InteractiveCarouselSectionProps {
  variant?: "cards" | "avatars" | "minimal";
  className?: string;
}

const SLIDES = [
  { title: "System Architecture", tag: "Slide 01", desc: "Modular tokens paired with zero-runtime Tailwind CSS v4 styles.", bg: "from-teal-500/20 to-emerald-500/10" },
  { title: "Motion Choreography", tag: "Slide 02", desc: "GSAP ScrollSmoother + reduced-motion safe micro-transitions.", bg: "from-indigo-500/20 to-sky-500/10" },
  { title: "Accessible Primitives", tag: "Slide 03", desc: "Full keyboard focus control across dialogs, menus, and tabs.", bg: "from-amber-500/20 to-rose-500/10" },
];

export function InteractiveCarouselSection({
  variant = "cards",
  className,
}: InteractiveCarouselSectionProps) {
  const [idx, setIdx] = useState(0);
  const current = SLIDES[idx];

  return (
    <section
      aria-label="Content carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") setIdx((i) => (i + 1) % SLIDES.length);
        if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length);
      }}
      className={cn("w-full max-w-2xl space-y-4 rounded-3xl border border-zinc-200 bg-white p-6", className)}
    >
      <div className={cn("rounded-2xl border border-zinc-200 bg-gradient-to-br p-8 transition-all", current.bg)}>
        <span className="rounded-full bg-white/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-800">
          {current.tag}
        </span>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-950">{current.title}</h3>
        <p className="mt-2 max-w-md text-sm text-zinc-700">{current.desc}</p>
        {variant === "avatars" && (
          <div className="mt-4 flex items-center gap-2 text-xs text-zinc-700">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-[11px] font-semibold text-white">
              {idx + 1}
            </span>
            <span>Curated by Open UI Design Systems Team</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-1.5" role="tablist" aria-label="Carousel slides">
          {SLIDES.map((s, sIdx) => (
            <button
              key={s.tag}
              type="button"
              role="tab"
              aria-selected={sIdx === idx}
              aria-label={`Go to ${s.tag}`}
              onClick={() => setIdx(sIdx)}
              className={cn(
                "h-2 rounded-full transition-all",
                sIdx === idx ? "w-6 bg-zinc-950" : "w-2 bg-zinc-300 hover:bg-zinc-400",
              )}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
            aria-label="Previous slide"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setIdx((i) => (i + 1) % SLIDES.length)}
            aria-label="Next slide"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
