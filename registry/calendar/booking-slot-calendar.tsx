"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

const DAYS = [
  { label: "Mon", num: "21" },
  { label: "Tue", num: "22" },
  { label: "Wed", num: "23" },
  { label: "Thu", num: "24" },
  { label: "Fri", num: "25" },
];

const SLOTS = [
  { time: "09:00 AM", available: true },
  { time: "10:30 AM", available: false },
  { time: "01:00 PM", available: true },
  { time: "03:30 PM", available: true },
];

export function BookingSlotCalendar({ className }: { className?: string }) {
  const [day, setDay] = useState("22");
  const [slot, setSlot] = useState<string | null>("01:00 PM");

  return (
    <div className={cn("w-full max-w-sm space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-950">Book a session</h3>
        <span className="text-xs text-zinc-500">30 min · UTC</span>
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {DAYS.map((d) => (
          <button
            key={d.num}
            type="button"
            onClick={() => setDay(d.num)}
            className={cn(
              "cursor-pointer rounded-xl border py-2 text-center text-xs transition-colors",
              day === d.num ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-200 text-zinc-700 hover:bg-zinc-50",
            )}
          >
            <div className="text-[10px] opacity-70">{d.label}</div>
            <div className="font-mono font-semibold">{d.num}</div>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {SLOTS.map((s) => (
          <button
            key={s.time}
            type="button"
            disabled={!s.available}
            onClick={() => setSlot(s.time)}
            className={cn(
              "h-9 cursor-pointer rounded-xl border font-mono text-xs transition-colors",
              !s.available
                ? "cursor-not-allowed border-zinc-100 bg-zinc-50 text-zinc-300 line-through"
                : slot === s.time
                  ? "border-teal-600 bg-teal-50 font-semibold text-teal-800"
                  : "border-zinc-200 text-zinc-700 hover:border-zinc-300",
            )}
          >
            {s.time}
          </button>
        ))}
      </div>
      {slot && (
        <p className="text-xs text-zinc-600">
          Selected: <strong className="text-zinc-950">Dec {day} at {slot}</strong>
        </p>
      )}
    </div>
  );
}
