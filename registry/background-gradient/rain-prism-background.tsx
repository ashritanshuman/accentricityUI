"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface RainPrismBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function RainPrismBackground({
  children,
  animated = false,
  className,
}: RainPrismBackgroundProps) {
  return (
    <div
      style={{
        background: 'linear-gradient(125deg, rgba(56,189,248,0.18) 0%, rgba(168,85,247,0.18) 45%, rgba(244,63,94,0.14) 75%, transparent 100%), repeating-linear-gradient(105deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 18px), #0f172a',
        
      }}
      className={cn(
        "relative flex min-h-[240px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border p-8 text-center",
        'border-zinc-800 text-white',
        animated && "transition-all duration-700 motion-reduce:transition-none",
        className,
      )}
    >
      {children ?? (
        <div className="relative z-10 max-w-sm space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-widest opacity-70">
            Gradient Surface
          </p>
          <h3 className="text-xl font-semibold tracking-tight">Rain Prism</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
