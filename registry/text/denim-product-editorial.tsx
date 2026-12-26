"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function DenimProductEditorial({ className }: { className?: string }) {
  return (
    <div className={cn("w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs", className)}>
      <div className="grid grid-cols-2 gap-3">
        <div className="relative aspect-square rounded-xl bg-gradient-to-br from-sky-800 to-indigo-950 p-3 flex items-end">
          <span className="-rotate-3 rounded bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-950">
            14 OZ SELVEDGE
          </span>
        </div>
        <div className="relative aspect-square rounded-xl bg-gradient-to-br from-slate-700 to-zinc-900 p-3 flex items-end">
          <span className="rotate-2 rounded bg-amber-200 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-950">
            RAW INDIGO
          </span>
        </div>
      </div>
      <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-zinc-600">
        Archival Workwear Jacket · Woven in Okayama
      </p>
    </div>
  );
}
