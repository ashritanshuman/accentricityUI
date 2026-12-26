"use client";

import React, { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

const LEVELS = [
  "bg-zinc-100",
  "bg-emerald-200",
  "bg-emerald-400",
  "bg-emerald-500",
  "bg-emerald-700",
];

export function GithubContributionGraph({
  username = "open-ui-dev",
  className,
}: {
  username?: string;
  className?: string;
}) {
  const [year, setYear] = useState(2026);
  const cells = useMemo(() => {
    return Array.from({ length: 140 }, (_, i) => ((i * 7 + year) % 11 === 0 ? 4 : (i * 3 + year) % 5));
  }, [year]);

  const total = cells.reduce((acc, lvl) => acc + lvl * 2, 0);

  return (
    <div className={cn("w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs", className)}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-zinc-950">{total} contributions in {year}</p>
          <p className="font-mono text-[11px] text-zinc-500">@{username}</p>
        </div>
        <div className="flex gap-1">
          {[2024, 2025, 2026].map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setYear(y)}
              className={cn(
                "cursor-pointer rounded-md px-2 py-1 font-mono text-[11px]",
                year === y ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200",
              )}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-20 gap-1">
        {cells.map((lvl, idx) => (
          <span
            key={idx}
            title={`Level ${lvl}`}
            className={cn("aspect-square rounded-[3px]", LEVELS[lvl])}
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-zinc-500">
        <span>Less</span>
        {LEVELS.map((cls, i) => (
          <span key={i} className={cn("h-2.5 w-2.5 rounded-[2px]", cls)} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
