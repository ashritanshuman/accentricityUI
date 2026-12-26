"use client";

import React, { useState } from "react";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

export function NowPlayingBar({
  track = "Editorial Dawn",
  artist = "Nadia Vance",
  className,
}: {
  track?: string;
  artist?: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(45);

  return (
    <div className={cn("flex w-full max-w-md flex-col gap-2 rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-white shadow-lg", className)}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-tr from-rose-500 to-amber-400" />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold">{track}</p>
            <p className="truncate text-[11px] text-zinc-400">{artist}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" aria-label="Previous" className="p-1 text-zinc-400 hover:text-white">
            <SkipBack className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => setPlaying((p) => !p)}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-zinc-950"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-0.5" />}
          </button>
          <button type="button" aria-label="Next" className="p-1 text-zinc-400 hover:text-white">
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={progress}
        aria-label="Track progress"
        onChange={(e) => setProgress(Number(e.target.value))}
        className="h-1 w-full accent-white"
      />
    </div>
  );
}
