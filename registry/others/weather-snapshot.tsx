"use client";

import React from "react";
import { CloudRain, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function WeatherSnapshotWidget({
  city = "San Francisco",
  temp = "18°",
  variant = "clear",
  className,
}: {
  city?: string;
  temp?: string;
  variant?: "clear" | "rain";
  className?: string;
}) {
  const rain = variant === "rain";
  return (
    <div
      className={cn(
        "flex h-44 w-56 flex-col justify-between rounded-3xl p-5 text-white shadow-md",
        rain ? "bg-gradient-to-br from-slate-700 to-slate-900" : "bg-gradient-to-br from-sky-500 to-blue-600",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium opacity-85">{city}</p>
          <p className="font-mono text-4xl font-semibold">{temp}</p>
        </div>
        {rain ? <CloudRain className="h-7 w-7 text-sky-200" /> : <Sun className="h-7 w-7 text-amber-200" />}
      </div>
      <div className="flex justify-between text-[11px] opacity-85">
        <span>H: 21° L: 13°</span>
        <span>Hum 62%</span>
      </div>
    </div>
  );
}
