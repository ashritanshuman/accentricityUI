"use client";

import React from "react";
import { Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function DailyMotivationCard({ className }: { className?: string }) {
  return (
    <div className={cn("relative w-64 rounded-3xl border border-amber-200 bg-[#fffdf7] p-6 shadow-xs", className)}>
      <div className="flex items-center justify-between">
        <Sun className="h-5 w-5 text-amber-500" />
        <span className="rotate-3 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
          GOOD DAY
        </span>
      </div>
      <h3 className="mt-5 font-serif-editorial text-3xl leading-tight text-zinc-950">
        Ship small, <br />
        craft carefully, <br />
        stay curious.
      </h3>
      <p className="mt-4 font-mono text-[11px] text-zinc-500">Morning Reminder · #042</p>
    </div>
  );
}
