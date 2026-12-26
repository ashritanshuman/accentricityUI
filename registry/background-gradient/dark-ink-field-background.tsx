"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface DarkInkFieldBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function DarkInkFieldBackground({
  children,
  animated = false,
  className,
}: DarkInkFieldBackgroundProps) {
  return (
    <div
      style={{
        background: 'radial-gradient(at 25% 30%, rgba(113,113,122,0.24) 0%, transparent 55%), radial-gradient(at 80% 70%, rgba(63,63,70,0.35) 0%, transparent 55%), #09090b',
        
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
          <h3 className="text-xl font-semibold tracking-tight">Dark Ink Field</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
