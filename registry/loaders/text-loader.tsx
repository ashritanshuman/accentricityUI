"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function TextLoader({
  text = "Building preview",
  className,
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div role="status" className={cn("inline-flex items-center gap-3 rounded-full border border-zinc-200 bg-white px-4 py-2 shadow-xs", className)}>
      <span className="h-3 w-3 animate-spin rounded-full border-2 border-zinc-200 border-t-teal-600 motion-reduce:animate-none" />
      <span className="text-xs font-medium tracking-wide text-zinc-700">{text}</span>
    </div>
  );
}
