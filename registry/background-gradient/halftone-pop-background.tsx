"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface HalftonePopBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function HalftonePopBackground({
  children,
  animated = false,
  className,
}: HalftonePopBackgroundProps) {
  return (
    <div
      style={{
        background: 'radial-gradient(#f43f5e 1.5px, transparent 1.5px), radial-gradient(#0d9488 1.5px, #fffbeb 1.5px)',
        backgroundSize: "16px 16px", backgroundPosition: "0 0, 8px 8px",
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
          <h3 className="text-xl font-semibold tracking-tight">Halftone Pop</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
