"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface MintLagoonBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function MintLagoonBackground({
  children,
  animated = false,
  className,
}: MintLagoonBackgroundProps) {
  return (
    <div
      style={{
        background: 'radial-gradient(at 20% 20%, #a7f3d0 0%, transparent 50%), radial-gradient(at 80% 25%, #99f6e4 0%, transparent 50%), radial-gradient(at 50% 85%, #bae6fd 0%, transparent 55%), #f8fffd',
        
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
          <h3 className="text-xl font-semibold tracking-tight">Mint Lagoon</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
