"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const BARS = [28, 52, 76, 40, 88, 62, 95, 44, 70, 54, 84, 38, 66, 90, 48, 72];

export function AudioRecorderWidget({
  title = "Design Review Memo",
  dateLabel = "Today · 12:30 PM",
  className,
}: {
  title?: string;
  dateLabel?: string;
  className?: string;
}) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(14);

  useEffect(() => {
    if (!recording) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [recording]);

  const formatted = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div
      className={cn(
        "w-full max-w-xs space-y-4 rounded-3xl border border-zinc-800 bg-zinc-950 p-5 text-white shadow-lg",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-[11px] text-zinc-400">{dateLabel}</p>
        </div>
        <span
          className={cn(
            "h-2.5 w-2.5 rounded-full",
            recording ? "animate-pulse bg-rose-500" : "bg-zinc-700",
          )}
        />
      </div>

      <div className="flex h-12 items-center justify-between gap-1 px-1">
        {BARS.map((height, idx) => (
          <span
            key={idx}
            style={{
              height: `${height}%`,
              animationDelay: `${idx * 65}ms`,
            }}
            className={cn(
              "w-1.5 origin-center rounded-full bg-rose-500 transition-opacity",
              recording ? "animate-[equalizer-bar_0.9s_ease-in-out_infinite] opacity-100" : "opacity-45",
            )}
          />
        ))}
      </div>

      <div className="flex items-center justify-between">
        <span className="font-mono text-lg font-semibold tabular-nums">{formatted}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Reset recording timer"
            onClick={() => {
              setRecording(false);
              setSeconds(0);
            }}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-800 text-zinc-400 hover:bg-zinc-900 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label={recording ? "Pause recording" : "Start recording"}
            onClick={() => setRecording((r) => !r)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-rose-500 text-white hover:bg-rose-600"
          >
            {recording ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
