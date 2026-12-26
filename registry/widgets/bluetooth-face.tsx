"use client";

import React, { useState } from "react";
import { Bluetooth } from "lucide-react";
import { cn } from "@/lib/utils";

export function BluetoothFaceWidget({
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
      aria-label={isOn ? "Turn Bluetooth off" : "Turn Bluetooth on"}
      onClick={() => {
        if (controlledOn === undefined) setInternalOn((v) => !v);
      }}
      className={cn(
        "flex h-40 w-40 cursor-pointer flex-col justify-between rounded-3xl border p-4 text-left transition-all duration-200 select-none motion-reduce:transition-none",
        isOn
          ? "border-teal-500/30 bg-teal-600 text-white shadow-md"
          : "border-zinc-200 bg-zinc-100 text-zinc-700",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <Bluetooth className="h-5 w-5" />
        <span className="font-mono text-xs font-semibold">{isOn ? "On" : "Off"}</span>
      </div>

      <div className="flex flex-col items-center py-2">
        <div className="flex gap-3">
          <span className={cn("h-2.5 w-2.5 rounded-full", isOn ? "bg-white" : "h-0.5 w-3 translate-y-1 bg-zinc-500")} />
          <span className={cn("h-2.5 w-2.5 rounded-full", isOn ? "bg-white" : "h-0.5 w-3 translate-y-1 bg-zinc-500")} />
        </div>
        <svg viewBox="0 0 24 12" className="mt-1.5 h-3 w-6">
          <path
            d={isOn ? "M4 3 Q12 11 20 3" : "M5 7 L19 7"}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <span className="text-[11px] opacity-85">
        {isOn ? "2 devices paired" : "Disconnected"}
      </span>
    </button>
  );
}
