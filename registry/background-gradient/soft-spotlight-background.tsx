"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface SoftSpotlightBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function SoftSpotlightBackground({
  children,
  animated = false,
  className,
}: SoftSpotlightBackgroundProps) {
  return (
    <div
      style={{
        background: 'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(24,24,27,0.08) 0%, transparent 72%), #ffffff',
        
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
          <h3 className="text-xl font-semibold tracking-tight">Soft Spotlight</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
