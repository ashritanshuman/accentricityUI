"use client";

import React, { useEffect, useState } from "react";
import { Mic } from "lucide-react";
import { cn } from "@/lib/utils";

export function RecorderFaceWidget({
  recording: controlled,
  className,
}: {
  recording?: boolean;
  className?: string;
}) {
  const [internal, setInternal] = useState(false);
  const [sec, setSec] = useState(0);
  const isRec = controlled ?? internal;

  useEffect(() => {
    if (!isRec) return;
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [isRec]);

  const time = `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

  return (
    <button
      type="button"
      aria-pressed={isRec}
      onClick={() => {
        if (controlled === undefined) setInternal((v) => !v);
      }}
      className={cn(
        "flex h-44 w-44 cursor-pointer flex-col items-center justify-between rounded-3xl border p-4 transition-colors select-none",
        isRec
          ? "border-rose-300 bg-rose-500 text-white shadow-md"
          : "border-zinc-200 bg-white text-zinc-900 shadow-xs",
        className,
      )}
    >
      <div className="flex w-full items-center justify-between text-xs font-medium">
        <span className="flex items-center gap-1">
          <Mic className="h-3.5 w-3.5" /> Memo
        </span>
        <span className="font-mono text-xs tabular-nums">{time}</span>
      </div>
      <div className="flex flex-col items-center">
        <div className="flex gap-3">
          <span className={cn("h-2.5 w-2.5 rounded-full", isRec ? "bg-white" : "bg-zinc-800")} />
          <span className={cn("h-2.5 w-2.5 rounded-full", isRec ? "bg-white" : "bg-zinc-800")} />
        </div>
        <span
          className={cn(
            "mt-2 rounded-full border-2",
            isRec ? "h-3 w-3 border-white bg-white/30" : "h-1 w-4 border-zinc-800",
          )}
        />
      </div>
      <span className="text-[11px] opacity-85">{isRec ? "Recording..." : "Tap to record"}</span>
    </button>
  );
}
