"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function IosDigitalClockWidget({
  hours,
  className,
}: {
  hours?: string;
  className?: string;
}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hh = hours ?? String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");

  return (
    <div
      className={cn(
        "relative flex h-40 w-40 flex-col items-center justify-center rounded-3xl border border-zinc-800 bg-zinc-950 text-white shadow-lg",
        className,
      )}
    >
      <span className="text-[10px] font-medium uppercase tracking-widest text-zinc-400">
        Local Time
      </span>
      <span className="mt-1 font-mono text-3xl font-semibold tracking-tight tabular-nums">
        {hh}:{mm}
      </span>
      <span className="mt-1 text-[11px] text-teal-400">
        {now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
      </span>
    </div>
  );
}
