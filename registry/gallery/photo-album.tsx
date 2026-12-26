"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const SLIDES = [
  { place: "Lisbon, PT", date: "Oct 2026", bg: "from-amber-200 to-rose-200" },
  { place: "Kyoto, JP", date: "Nov 2026", bg: "from-emerald-200 to-teal-200" },
  { place: "Oslo, NO", date: "Dec 2026", bg: "from-sky-200 to-indigo-200" },
];

export function PhotoAlbumCarousel({ className }: { className?: string }) {
  const [idx, setIdx] = useState(0);
  const current = SLIDES[idx];

  return (
    <div className={cn("w-64 rounded-2xl border border-zinc-200 bg-white p-3 shadow-xs", className)}>
      <div className={cn("relative aspect-square w-full overflow-hidden rounded-xl bg-gradient-to-br p-3 flex items-end", current.bg)}>
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-1 text-zinc-800 shadow"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => setIdx((i) => (i + 1) % SLIDES.length)}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-1 text-zinc-800 shadow"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <div className="rounded-lg bg-white/85 px-2.5 py-1 text-[11px] font-medium text-zinc-900 backdrop-blur-xs">
          {current.place} · {current.date}
        </div>
      </div>
      <div className="mt-2.5 flex justify-center gap-1.5">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIdx(i)}
            className={cn("h-1.5 rounded-full transition-all", i === idx ? "w-4 bg-zinc-900" : "w-1.5 bg-zinc-300")}
          />
        ))}
      </div>
    </div>
  );
}
