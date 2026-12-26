"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface TropicalTideBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function TropicalTideBackground({
  children,
  animated = false,
  className,
}: TropicalTideBackgroundProps) {
  return (
    <div
      style={{
        background: 'radial-gradient(at 15% 25%, #2dd4bf 0%, transparent 50%), radial-gradient(at 80% 20%, #bef264 0%, transparent 48%), radial-gradient(at 55% 85%, #38bdf8 0%, transparent 55%), #ecfeff',
        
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
          <h3 className="text-xl font-semibold tracking-tight">Tropical Tide</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
