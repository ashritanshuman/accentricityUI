"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function EventCountdownCard({
  eventName = "Open UI v2.0 Keynote",
  days = 12,
  hours = 8,
  minutes = 42,
  className,
}: {
  eventName?: string;
  days?: number;
  hours?: number;
  minutes?: number;
  className?: string;
}) {
  return (
    <div className={cn("w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs", className)}>
      <p className="font-mono text-[10px] uppercase tracking-widest text-teal-700">Upcoming Event</p>
      <h3 className="mt-1 font-serif-editorial text-2xl text-zinc-950">{eventName}</h3>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {[
          { val: days, lbl: "Days" },
          { val: hours, lbl: "Hours" },
          { val: minutes, lbl: "Mins" },
        ].map((u) => (
          <div key={u.lbl} className="rounded-xl border border-zinc-200 bg-zinc-50 py-2.5">
            <p className="font-mono text-2xl font-semibold text-zinc-950">{String(u.val).padStart(2, "0")}</p>
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">{u.lbl}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
