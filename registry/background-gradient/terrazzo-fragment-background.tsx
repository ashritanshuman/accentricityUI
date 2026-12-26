"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface TerrazzoFragmentBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function TerrazzoFragmentBackground({
  children,
  animated = false,
  className,
}: TerrazzoFragmentBackgroundProps) {
  return (
    <div
      style={{
        background: 'radial-gradient(circle at 20% 25%, #fb7185 3px, transparent 3.5px), radial-gradient(circle at 75% 30%, #14b8a6 4px, transparent 4.5px), radial-gradient(circle at 45% 75%, #f59e0b 3.5px, transparent 4px), #f5f5f4',
        backgroundSize: "48px 48px",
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
          <h3 className="text-xl font-semibold tracking-tight">Terrazzo Fragment</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
