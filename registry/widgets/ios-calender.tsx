"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function IosCalenderWidget({ className }: { className?: string }) {
  const now = new Date();
  const weekday = now.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
  const day = now.getDate();
  const month = now.toLocaleDateString("en-US", { month: "long" });

  return (
    <div
      className={cn(
        "flex h-40 w-40 flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-white p-4 shadow-xs",
        className,
      )}
    >
      <span className="text-xs font-bold tracking-wider text-rose-600">{weekday}</span>
      <span className="mt-0.5 font-sans text-5xl font-semibold tracking-tight text-zinc-950">
        {day}
      </span>
      <span className="mt-1 text-xs font-medium text-zinc-500">{month}</span>
    </div>
  );
}
