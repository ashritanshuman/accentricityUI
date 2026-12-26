"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Square } from "lucide-react";
import { cn } from "@/lib/utils";

export function StopwatchWidget({ className }: { className?: string }) {
  const [ms, setMs] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const start = Date.now() - ms;
    const id = setInterval(() => setMs(Date.now() - start), 50);
    return () => clearInterval(id);
  }, [running, ms]);

  const totalSec = Math.floor(ms / 1000);
  const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const secs = String(totalSec % 60).padStart(2, "0");
  const centis = String(Math.floor((ms % 1000) / 10)).padStart(2, "0");

  return (
    <div
      className={cn(
        "flex w-56 flex-col justify-between gap-4 rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs",
        className,
      )}
    >
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span className="font-medium">Stopwatch</span>
        <span
          className={cn(
            "h-2 w-2 rounded-full",
            running ? "bg-emerald-500" : "bg-zinc-300",
          )}
        />
      </div>

      <p className="text-center font-mono text-3xl font-semibold tabular-nums text-zinc-950">
        {mins}:{secs}
        <span className="text-lg text-zinc-400">.{centis}</span>
      </p>

      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          aria-label="Reset stopwatch"
          onClick={() => {
            setRunning(false);
            setMs(0);
          }}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 text-zinc-600 hover:bg-zinc-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          aria-label={running ? "Pause stopwatch" : "Start stopwatch"}
          onClick={() => setRunning((r) => !r)}
          className="flex h-9 w-12 cursor-pointer items-center justify-center rounded-xl bg-zinc-950 text-white hover:bg-zinc-800"
        >
          {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <button
          type="button"
          aria-label="Stop stopwatch"
          onClick={() => setRunning(false)}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 text-zinc-600 hover:bg-zinc-50"
        >
          <Square className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
