"use client";

import React, { useState } from "react";
import { Flashlight } from "lucide-react";
import { cn } from "@/lib/utils";

export function TorchFaceWidget({
  on: controlledOn,
  defaultOn = false,
  className,
}: {
  on?: boolean;
  defaultOn?: boolean;
  className?: string;
}) {
  const [internal, setInternal] = useState(defaultOn);
  const isOn = controlledOn ?? internal;

  return (
    <button
      type="button"
      aria-pressed={isOn}
      aria-label={isOn ? "Turn torch off" : "Turn torch on"}
      onClick={() => {
        if (controlledOn === undefined) setInternal((v) => !v);
      }}
      className={cn(
        "flex h-40 w-40 cursor-pointer flex-col justify-between rounded-3xl border p-4 text-left transition-all duration-200 select-none motion-reduce:transition-none",
        isOn
          ? "border-amber-300 bg-amber-300 text-amber-950 shadow-[0_8px_24px_rgba(251,191,36,0.35)]"
          : "border-zinc-200 bg-zinc-100 text-zinc-700",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <Flashlight className="h-5 w-5" />
        <span className="font-mono text-xs font-semibold">{isOn ? "On" : "Off"}</span>
      </div>
      <div className="flex flex-col items-center py-2">
        <div className="flex gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-current" />
          <span className="h-2.5 w-2.5 rounded-full bg-current" />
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
      <span className="text-[11px] opacity-80">{isOn ? "Beam active" : "Tap to illuminate"}</span>
    </button>
  );
}
