"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const REVIEWS = [
  { quote: "The typography and tactile shadows hold together across every category.", author: "Nora P.", role: "Design Lead" },
  { quote: "Zero runtime bloat and real TypeScript types right inside our codebase.", author: "Devon K.", role: "Staff Engineer" },
  { quote: "The playground light/dark toggle caught three contrast bugs before launch.", author: "Sora T.", role: "Frontend Architect" },
];

export function TestimonialCarousel({ className }: { className?: string }) {
  const [idx, setIdx] = useState(0);
  const current = REVIEWS[idx];

  return (
    <div className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs", className)}>
      <div className="flex gap-1 text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-amber-400" />
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-zinc-800">&ldquo;{current.quote}&rdquo;</p>
      <div className="mt-4 flex items-center justify-between">
        <div className="text-xs">
          <span className="font-semibold text-zinc-950">{current.author}</span>{" "}
          <span className="text-zinc-500">· {current.role}</span>
        </div>
        <div className="flex gap-1.5">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setIdx(i)}
              className={cn("h-2 rounded-full transition-all", i === idx ? "w-5 bg-zinc-900" : "w-2 bg-zinc-200")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
