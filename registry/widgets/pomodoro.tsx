"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export function PomodoroWidget({
  initialSeconds = 25 * 60,
  className,
}: {
  initialSeconds?: number;
  className?: string;
}) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const id = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running, secondsLeft]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const pct = (secondsLeft / initialSeconds) * 100;

  return (
    <div
      className={cn(
        "flex h-44 w-44 flex-col items-center justify-between rounded-3xl border border-zinc-800 bg-zinc-950 p-4 text-white shadow-lg",
        className,
      )}
    >
      <div className="flex w-full items-center justify-between text-[11px] text-zinc-400">
        <span>Pomodoro</span>
        <button
          type="button"
          aria-label="Reset pomodoro"
          onClick={() => {
            setRunning(false);
            setSecondsLeft(initialSeconds);
          }}
          className="rounded p-1 hover:bg-zinc-800 hover:text-white"
        >
          <RotateCcw className="h-3 w-3" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => setRunning((r) => !r)}
        aria-label={running ? "Pause timer" : "Start timer"}
        className="flex cursor-pointer flex-col items-center gap-1"
      >
        <span className="font-mono text-3xl font-semibold tabular-nums">
          {mins}:{secs}
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-teal-400">
          {running ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          {running ? "Focusing" : "Tap to start"}
        </span>
      </button>

      <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-800">
        <div style={{ width: `${pct}%` }} className="h-full bg-teal-400" />
      </div>
    </div>
  );
}
