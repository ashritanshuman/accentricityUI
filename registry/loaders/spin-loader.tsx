"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function SpinLoader({
  size = "md",
  label = "Loading...",
  className,
}: {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}) {
  const dim = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-8 w-8" : "h-6 w-6";
  return (
    <div role="status" aria-label={label} className={cn("inline-flex items-center gap-2 text-zinc-700", className)}>
      <Loader2 className={cn("animate-spin motion-reduce:animate-none", dim)} />
      <span className="sr-only">{label}</span>
    </div>
  );
}
