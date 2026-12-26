"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function StackedCardsEffect({ className }: { className?: string }) {
  return (
    <div className={cn("group relative h-44 w-64 select-none", className)}>
      <div className="absolute inset-0 -rotate-6 rounded-2xl border border-zinc-200 bg-amber-50 transition-transform duration-300 group-hover:-rotate-8 motion-reduce:transition-none" />
      <div className="absolute inset-0 rotate-4 rounded-2xl border border-zinc-200 bg-teal-50 transition-transform duration-300 group-hover:rotate-6 motion-reduce:transition-none" />
      <div className="relative flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 shadow-md">
        <span className="font-mono text-[10px] uppercase tracking-wider text-teal-700">Collection</span>
        <div>
          <h3 className="text-base font-semibold text-zinc-950">Design Systems Kit</h3>
          <p className="mt-1 text-xs text-zinc-500">Layered card deck with CSS-only depth.</p>
        </div>
      </div>
    </div>
  );
}
