"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface GraphPaperPatternProps {
  children?: React.ReactNode;
  className?: string;
}

export function GraphPaperPattern({ children, className }: GraphPaperPatternProps) {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        backgroundImage: 'linear-gradient(to right, rgba(24,24,27,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.07) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
      className={cn(
        "relative flex min-h-[240px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 p-8 text-center text-zinc-950",
        className,
      )}
    >
      {children ?? (
        <div className="rounded-xl border border-zinc-200/80 bg-white/85 px-5 py-3 backdrop-blur-xs">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            CSS Pattern
          </p>
          <h3 className="mt-0.5 text-base font-semibold text-zinc-950">Graph Paper</h3>
        </div>
      )}
    </div>
  );
}
