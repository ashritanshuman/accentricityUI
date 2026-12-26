"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

export function MusicPlayerCard({
  title = "Midnight Telemetry",
  artist = "Kestrel Echo",
  duration = 214,
  className,
}: {
  title?: string;
  artist?: string;
  duration?: number;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [sec, setSec] = useState(64);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setSec((s) => (s >= duration ? 0 : s + 1)), 1000);
    return () => clearInterval(id);
  }, [playing, duration]);

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className={cn("w-72 rounded-3xl border border-zinc-800 bg-zinc-950 p-5 text-white shadow-xl", className)}>
      <div className="aspect-square w-full rounded-2xl bg-[radial-gradient(at_30%_20%,#14b8a6_0%,transparent_55%),radial-gradient(at_80%_80%,#6366f1_0%,transparent_55%),#18181b] p-4 flex items-end">
        <span className="rounded bg-black/50 px-2 py-0.5 font-mono text-[10px] text-zinc-200">HI-RES</span>
      </div>
      <div className="mt-4">
        <h3 className="truncate text-sm font-semibold">{title}</h3>
        <p className="text-xs text-zinc-400">{artist}</p>
      </div>
      <div className="mt-4 space-y-1.5">
        <input
          type="range"
          min={0}
          max={duration}
          value={sec}
          aria-label="Seek track position"
          onChange={(e) => setSec(Number(e.target.value))}
          className="h-1 w-full accent-teal-400"
        />
        <div className="flex justify-between font-mono text-[10px] text-zinc-400">
          <span>{fmt(sec)}</span>
          <span>{fmt(duration)}</span>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-5">
        <button type="button" aria-label="Previous track" onClick={() => setSec(0)} className="cursor-pointer text-zinc-300 hover:text-white">
          <SkipBack className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => setPlaying((p) => !p)}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-zinc-950 hover:bg-zinc-200"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
        </button>
        <button type="button" aria-label="Next track" onClick={() => setSec(0)} className="cursor-pointer text-zinc-300 hover:text-white">
          <SkipForward className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
