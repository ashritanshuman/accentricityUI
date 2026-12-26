"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface LinenWeaveBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function LinenWeaveBackground({
  children,
  animated = false,
  className,
}: LinenWeaveBackgroundProps) {
  return (
    <div
      style={{
        background: 'repeating-linear-gradient(0deg, rgba(120,113,108,0.06) 0 1px, transparent 1px 6px), repeating-linear-gradient(90deg, rgba(120,113,108,0.06) 0 1px, transparent 1px 6px), #f5f2eb',
        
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
          <h3 className="text-xl font-semibold tracking-tight">Linen Weave</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
