"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface InkWashBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function InkWashBackground({
  children,
  animated = false,
  className,
}: InkWashBackgroundProps) {
  return (
    <div
      style={{
        background: 'radial-gradient(at 30% 30%, rgba(120,113,108,0.18) 0%, transparent 55%), radial-gradient(at 75% 70%, rgba(168,162,158,0.2) 0%, transparent 55%), #fafaf9',
        
      }}
      className={cn(
        "relative flex min-h-[240px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border p-8 text-center",
        'border-zinc-200 text-zinc-950',
        animated && "transition-all duration-700 motion-reduce:transition-none",
        className,
      )}
    >
      {children ?? (
        <div className="relative z-10 max-w-sm space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-widest opacity-70">
            Gradient Surface
          </p>
          <h3 className="text-xl font-semibold tracking-tight">Ink Wash</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
