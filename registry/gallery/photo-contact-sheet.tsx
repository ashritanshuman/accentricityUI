"use client";

import React from "react";
import { cn } from "@/lib/utils";

const CELLS = [
  { num: "01A", bg: "from-zinc-200 to-zinc-400" },
  { num: "02A", bg: "from-stone-200 to-stone-400" },
  { num: "03A", bg: "from-slate-200 to-slate-400" },
  { num: "04A", bg: "from-neutral-200 to-neutral-400" },
];

export function PhotoContactSheet({ roll = "ILFORD HP5 · SHEET 04", className }: { roll?: string; className?: string }) {
  return (
    <div className={cn("w-64 rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-white shadow-lg", className)}>
      <p className="mb-3 font-mono text-[10px] tracking-widest text-zinc-400">{roll}</p>
      <div className="grid grid-cols-2 gap-2.5">
        {CELLS.map((c) => (
          <div key={c.num} className="space-y-1">
            <div className={cn("aspect-[4/3] rounded bg-gradient-to-br", c.bg)} />
            <p className="font-mono text-[10px] text-amber-400">{c.num}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
