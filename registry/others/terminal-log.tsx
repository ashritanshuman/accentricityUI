"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function TerminalLogWindow({ className }: { className?: string }) {
  return (
    <div className={cn("w-full max-w-md overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 font-mono text-xs text-zinc-200 shadow-xl", className)}>
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </div>
        <span className="text-[11px] text-zinc-400">open-ui — zsh</span>
      </div>
      <div className="space-y-1.5 p-4 leading-relaxed">
        <p><span className="text-teal-400">$</span> npm run typecheck &amp;&amp; npm test</p>
        <p className="text-emerald-400">✓ 207 components verified</p>
        <p className="text-zinc-400">✓ Tailwind v4 tokens compiled in 140ms</p>
        <p><span className="text-teal-400">$</span> <span className="inline-block h-3.5 w-2 animate-pulse bg-zinc-300 align-middle" /></p>
      </div>
    </div>
  );
}
