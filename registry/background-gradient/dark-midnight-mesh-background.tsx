"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface DarkMidnightMeshBackgroundProps {
  children?: React.ReactNode;
  animated?: boolean;
  className?: string;
}

export function DarkMidnightMeshBackground({
  children,
  animated = false,
  className,
}: DarkMidnightMeshBackgroundProps) {
  return (
    <div
      style={{
        background: 'radial-gradient(at 15% 20%, rgba(14,165,233,0.26) 0%, transparent 50%), radial-gradient(at 85% 80%, rgba(20,184,166,0.24) 0%, transparent 50%), #020617',
        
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
          <h3 className="text-xl font-semibold tracking-tight">Dark Midnight Mesh</h3>
          <p className="text-xs opacity-75">
            Wrap hero sections, cards, or previews with this zero-image CSS surface.
          </p>
        </div>
      )}
    </div>
  );
}
