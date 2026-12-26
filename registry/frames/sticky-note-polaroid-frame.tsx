"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function StickyNotePolaroidFrame({
  noteHeader = "NOTE",
  noteBody = "Ship clean tokens before Friday.",
  noteFooter = "— Team",
  children,
  className,
}: {
  noteHeader?: string;
  noteBody?: string;
  noteFooter?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative w-64 rounded-sm border border-zinc-200 bg-white p-3 pb-6 shadow-md", className)}>
      <div className="aspect-[4/3] w-full bg-gradient-to-br from-emerald-100 to-teal-200 flex items-center justify-center">
        {children ?? <span className="font-mono text-xs text-teal-900">Media Slot</span>}
      </div>
      <div className="absolute -right-4 -top-4 w-32 rotate-3 rounded-sm border border-amber-300 bg-amber-100 p-2.5 text-[11px] text-amber-950 shadow">
        <p className="font-mono text-[9px] font-bold">{noteHeader}</p>
        <p className="mt-1 leading-snug">{noteBody}</p>
        <p className="mt-1 text-right opacity-70">{noteFooter}</p>
      </div>
    </div>
  );
}
