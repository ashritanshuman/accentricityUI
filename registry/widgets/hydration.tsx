"use client";

import React, { useState } from "react";
import { Droplets } from "lucide-react";
import { cn } from "@/lib/utils";

export function HydrationWidget({
  goal = 8,
  initialGlasses = 5,
  className,
}: {
  goal?: number;
  initialGlasses?: number;
  className?: string;
}) {
  const [glasses, setGlasses] = useState(initialGlasses);
  const pct = Math.min(100, Math.round((glasses / goal) * 100));

  return (
    <button
      type="button"
      onClick={() => setGlasses((g) => (g >= goal ? 1 : g + 1))}
      aria-label={`Hydration ${glasses} of ${goal} glasses, tap to log a glass`}
      className={cn(
        "relative flex h-48 w-36 cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-sky-200 bg-white p-4 text-left shadow-xs select-none",
        className,
      )}
    >
      <div
        aria-hidden="true"
        style={{ height: `${pct}%` }}
        className="absolute inset-x-0 bottom-0 bg-sky-100 transition-all duration-300 motion-reduce:transition-none"
      />
      <div className="relative z-10 flex items-center justify-between text-sky-700">
        <Droplets className="h-4 w-4" />
        <span className="font-mono text-xs font-semibold">{pct}%</span>
      </div>
      <div className="relative z-10">
        <p className="font-mono text-2xl font-semibold text-zinc-950">
          {glasses}/{goal}
        </p>
        <p className="text-[11px] text-zinc-600">Tap to log glass</p>
      </div>
    </button>
  );
}
