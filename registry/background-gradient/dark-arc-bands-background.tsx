"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface DarkArcBandsBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function DarkArcBandsBackground({
  children,
  animated = false,
  className,
}: DarkArcBandsBackgroundProps) {
  return (
    <div
      style={{
        background: 'radial-gradient(circle at 50% 115%, rgba(244,63,94,0.45) 0%, rgba(245,158,11,0.35) 28%, rgba(20,184,166,0.3) 56%, rgba(56,189,248,0.22) 78%, #09090b 100%)',
        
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
          <h3 className="text-xl font-semibold tracking-tight">Dark Arc Bands</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
