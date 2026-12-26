"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type WatchVariant = "black" | "silver" | "titanium" | "starlight" | "blue" | "gold" | "rose";

const CASE_FINISH: Record<WatchVariant, string> = {
  black: "from-zinc-700 to-zinc-900",
  silver: "from-zinc-200 to-zinc-400",
  titanium: "from-stone-300 to-stone-500",
  starlight: "from-amber-100 to-stone-300",
  blue: "from-sky-400 to-blue-700",
  gold: "from-amber-300 to-amber-500",
  rose: "from-rose-200 to-rose-400",
};

export function AppleWatchMockupCard({
  variant = "titanium",
  children,
  className,
}: {
  variant?: WatchVariant;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center select-none", className)}>
      <div className="h-12 w-24 rounded-t-2xl bg-gradient-to-b from-zinc-800 to-zinc-700 shadow-inner" />
      <div className="relative flex items-center">
        <div
          className={cn(
            "relative h-44 w-36 rounded-[36px] bg-gradient-to-b p-[4px] shadow-xl",
            CASE_FINISH[variant] ?? CASE_FINISH.titanium,
          )}
        >
          <div className="h-full w-full overflow-hidden rounded-[32px] bg-zinc-950 p-2">
            <div className="flex h-full w-full flex-col justify-between rounded-[24px] bg-black p-3 text-white">
              {children ?? (
                <>
                  <div className="flex items-center justify-between font-mono text-[10px] text-teal-400">
                    <span>10:09</span>
                    <span>72 BPM</span>
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-semibold">Activity</p>
                    <p className="font-mono text-lg font-bold text-emerald-400">84%</p>
                  </div>
                  <p className="text-center text-[10px] capitalize text-zinc-400">{variant}</p>
                </>
              )}
            </div>
          </div>
        </div>
        {/* Digital crown + side button */}
        <div className="-ml-0.5 flex flex-col gap-3">
          <span className="h-7 w-2 rounded-r-md bg-zinc-400 shadow" />
          <span className="h-4 w-1.5 rounded-r-sm bg-zinc-500" />
        </div>
      </div>
      <div className="h-12 w-24 rounded-b-2xl bg-gradient-to-t from-zinc-800 to-zinc-700 shadow-inner" />
    </div>
  );
}
