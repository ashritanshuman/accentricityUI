"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function HardShadowPolaroidFrame({
  caption = "Studio Morning · Dec 20",
  children,
  className,
}: {
  caption?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-60 border-2 border-zinc-950 bg-white p-3 pb-5 shadow-[6px_6px_0_#09090b]",
        className,
      )}
    >
      <div className="aspect-square w-full border border-zinc-900 bg-gradient-to-tr from-amber-200 via-rose-100 to-sky-200 flex items-center justify-center">
        {children ?? <span className="font-mono text-xs text-zinc-700">4:4 Frame</span>}
      </div>
      <p className="mt-3 text-center font-mono text-xs font-medium text-zinc-900">{caption}</p>
    </div>
  );
}
