"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface PaperFoldBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function PaperFoldBackground({
  children,
  animated = false,
  className,
}: PaperFoldBackgroundProps) {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #ffffff 0%, #f4f4f5 49.5%, #e4e4e7 50%, #fafafa 51%, #f4f4f5 100%)',
        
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
          <h3 className="text-xl font-semibold tracking-tight">Paper Fold</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
