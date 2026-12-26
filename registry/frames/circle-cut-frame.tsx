"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function CircleCutFrame({
  frameColor = "#ffffff",
  children,
  className,
}: {
  frameColor?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{ backgroundColor: frameColor }}
      className={cn("relative w-64 border border-zinc-200 p-4 shadow-sm", className)}
    >
      <span aria-hidden="true" className="absolute -left-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-zinc-200 bg-zinc-50" />
      <span aria-hidden="true" className="absolute -right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-zinc-200 bg-zinc-50" />
      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-gradient-to-br from-teal-100 via-sky-100 to-amber-100 p-4 flex items-end">
        {children ?? <span className="font-mono text-xs font-medium text-zinc-700">Ticket Frame</span>}
      </div>
    </div>
  );
}
