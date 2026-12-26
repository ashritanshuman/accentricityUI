"use client";

import React from "react";
import { cn } from "@/lib/utils";

const FRAMES = [
  { id: "01", gradient: "from-amber-200 to-rose-300" },
  { id: "02", gradient: "from-sky-200 to-teal-300" },
  { id: "03", gradient: "from-violet-200 to-indigo-300" },
  { id: "04", gradient: "from-emerald-200 to-lime-300" },
];

export function FilmStripGallery({ rollLabel = "KODAK PORTRA 400 · ROLL 12", className }: { rollLabel?: string; className?: string }) {
  return (
    <div className={cn("w-full max-w-lg overflow-x-auto rounded-2xl bg-zinc-950 p-3 text-white shadow-lg", className)}>
      <p className="mb-2 font-mono text-[10px] tracking-widest text-amber-400">{rollLabel}</p>
      <div className="flex gap-2">
        {FRAMES.map((f) => (
          <div key={f.id} className="w-28 shrink-0 space-y-1">
            <div className="flex justify-between px-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="h-1.5 w-2 rounded-[1px] bg-zinc-700" />
              ))}
            </div>
            <div className={cn("aspect-[4/3] rounded bg-gradient-to-br p-2 flex items-end", f.gradient)}>
              <span className="font-mono text-[10px] font-bold text-zinc-900">{f.id}</span>
            </div>
            <div className="flex justify-between px-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="h-1.5 w-2 rounded-[1px] bg-zinc-700" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
