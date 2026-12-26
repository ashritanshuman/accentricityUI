"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface DarkRoseNoirBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function DarkRoseNoirBackground({
  children,
  animated = false,
  className,
}: DarkRoseNoirBackgroundProps) {
  return (
    <div
      style={{
        background: 'radial-gradient(at 70% 25%, rgba(225,29,72,0.28) 0%, transparent 50%), radial-gradient(at 25% 80%, rgba(190,18,60,0.22) 0%, transparent 55%), #09090b',
        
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
          <h3 className="text-xl font-semibold tracking-tight">Dark Rose Noir</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
