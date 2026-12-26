"use client";

import React, { useState } from "react";
import { Moon } from "lucide-react";
import { cn } from "@/lib/utils";

export function DndFaceWidget({
  on: controlledOn,
  defaultOn = true,
  className,
}: {
  on?: boolean;
  defaultOn?: boolean;
  className?: string;
}) {
  const [internalOn, setInternalOn] = useState(defaultOn);
  const isOn = controlledOn ?? internalOn;

  return (
    <button
      type="button"
      aria-pressed={isOn}
      aria-label={isOn ? "Turn Focus mode off" : "Turn Focus mode on"}
      onClick={() => {
        if (controlledOn === undefined) setInternalOn((v) => !v);
      }}
      className={cn(
        "flex h-40 w-40 cursor-pointer flex-col justify-between rounded-3xl border p-4 text-left transition-all duration-200 select-none motion-reduce:transition-none",
        isOn
          ? "border-indigo-500/30 bg-indigo-600 text-white shadow-md"
          : "border-zinc-200 bg-zinc-100 text-zinc-700",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <Moon className="h-5 w-5" />
        <span className="font-mono text-xs font-semibold">{isOn ? "Focus" : "Off"}</span>
      </div>

      <div className="flex flex-col items-center py-2">
        <div className="flex gap-3">
          <span className={cn("h-1.5 w-3 rounded-full", isOn ? "bg-white/90" : "bg-zinc-500")} />
          <span className={cn("h-1.5 w-3 rounded-full", isOn ? "bg-white/90" : "bg-zinc-500")} />
        </div>
        <span className={cn("mt-2 h-1.5 w-3 rounded-full", isOn ? "bg-white/80" : "bg-zinc-400")} />
      </div>

      <span className="text-[11px] opacity-85">
        {isOn ? "Do Not Disturb" : "Notifications active"}
      </span>
    </button>
  );
}
