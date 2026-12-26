"use client";

import React, { useState } from "react";
import { ChevronRight, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

export type IpodVariant = "silver" | "black" | "white" | "pink" | "blue" | "green" | "red";

const SHELL: Record<IpodVariant, string> = {
  silver: "bg-gradient-to-b from-zinc-100 to-zinc-300 text-zinc-800 border-zinc-300",
  black: "bg-gradient-to-b from-zinc-800 to-zinc-950 text-zinc-100 border-zinc-700",
  white: "bg-white text-zinc-800 border-zinc-200",
  pink: "bg-gradient-to-b from-pink-200 to-rose-300 text-rose-950 border-rose-300",
  blue: "bg-gradient-to-b from-sky-200 to-blue-300 text-sky-950 border-sky-300",
  green: "bg-gradient-to-b from-emerald-200 to-teal-300 text-emerald-950 border-emerald-300",
  red: "bg-gradient-to-b from-red-500 to-rose-700 text-white border-rose-700",
};

const MENU_ITEMS = ["Music", "Photos", "Extras", "Settings"];

export function IpodMockupCard({
  variant = "silver",
  className,
}: {
  variant?: IpodVariant;
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={cn(
        "mx-auto flex w-56 flex-col items-center justify-between gap-5 rounded-[28px] border p-4 shadow-xl select-none",
        SHELL[variant] ?? SHELL.silver,
        className,
      )}
    >
      {/* Screen */}
      <div className="w-full overflow-hidden rounded-xl border-2 border-zinc-800 bg-white text-zinc-950 shadow-inner">
        <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100 px-2.5 py-1 text-[10px] font-semibold">
          <span>iPod</span>
          <span>{playing ? "▶" : "❚❚"}</span>
        </div>
        <ul className="divide-y divide-zinc-100 text-xs">
          {MENU_ITEMS.map((item, idx) => (
            <li
              key={item}
              className={cn(
                "flex items-center justify-between px-2.5 py-1.5 font-medium",
                idx === activeIndex ? "bg-sky-500 text-white" : "text-zinc-800",
              )}
            >
              <span>{item}</span>
              <ChevronRight className="h-3 w-3" />
            </li>
          ))}
        </ul>
      </div>

      {/* Click wheel */}
      <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-white/90 text-zinc-600 shadow-inner ring-1 ring-black/10">
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          className="absolute top-2.5 cursor-pointer text-[9px] font-bold tracking-wider hover:text-zinc-950"
        >
          MENU
        </button>
        <button
          type="button"
          aria-label="Previous item"
          onClick={() => setActiveIndex((i) => (i - 1 + MENU_ITEMS.length) % MENU_ITEMS.length)}
          className="absolute left-3 cursor-pointer p-1 hover:text-zinc-950"
        >
          <SkipBack className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          aria-label="Next item"
          onClick={() => setActiveIndex((i) => (i + 1) % MENU_ITEMS.length)}
          className="absolute right-3 cursor-pointer p-1 hover:text-zinc-950"
        >
          <SkipForward className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => setPlaying((p) => !p)}
          className="absolute bottom-2.5 cursor-pointer p-1 hover:text-zinc-950"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
        <button
          type="button"
          aria-label="Select menu item"
          onClick={() => setPlaying((p) => !p)}
          className="h-12 w-12 cursor-pointer rounded-full border border-zinc-200 bg-zinc-100 shadow-sm active:scale-95"
        />
      </div>
    </div>
  );
}
