"use client";

import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function MonthPickerCalendar({ className }: { className?: string }) {
  const [cursor, setCursor] = useState(() => new Date(2026, 11, 1));
  const [selected, setSelected] = useState(20);

  const days = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1).getDay();
    const total = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
    return [...Array<null>(first).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];
  }, [cursor]);

  const title = cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div className={cn("w-72 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs", className)}>
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => setCursor((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))}
          className="rounded-lg p-1.5 text-zinc-600 hover:bg-zinc-100"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-xs font-semibold text-zinc-950">{title}</span>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => setCursor((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))}
          className="rounded-lg p-1.5 text-zinc-600 hover:bg-zinc-100"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs">
        {days.map((d, idx) =>
          d ? (
            <button
              key={idx}
              type="button"
              onClick={() => setSelected(d)}
              className={cn(
                "h-8 w-8 cursor-pointer rounded-lg",
                d === selected ? "bg-zinc-900 font-semibold text-white" : "text-zinc-700 hover:bg-zinc-100",
              )}
            >
              {d}
            </button>
          ) : (
            <span key={idx} />
          ),
        )}
      </div>
    </div>
  );
}
