"use client";

import React, { useState } from "react";
import { Wifi, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";

export function WiFiToggleWidget({
  networkName = "Studio_5GHz",
  defaultOn = true,
  className,
}: {
  networkName?: string;
  defaultOn?: boolean;
  className?: string;
}) {
  const [on, setOn] = useState(defaultOn);

  return (
    <div
      className={cn(
        "flex w-64 items-center justify-between rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
            on ? "bg-sky-500 text-white" : "bg-zinc-100 text-zinc-400",
          )}
        >
          {on ? <Wifi className="h-5 w-5" /> : <WifiOff className="h-5 w-5" />}
        </div>
        <div>
          <p className="text-xs font-semibold text-zinc-950">Wi-Fi</p>
          <p className="text-[11px] text-zinc-500">{on ? networkName : "Off"}</p>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Toggle Wi-Fi"
        onClick={() => setOn((v) => !v)}
        className={cn(
          "relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full p-0.5 transition-colors",
          on ? "bg-emerald-500" : "bg-zinc-300",
        )}
      >
        <span
          className={cn(
            "h-5 w-5 rounded-full bg-white shadow-xs transition-transform",
            on ? "translate-x-5" : "translate-x-0",
          )}
        />
      </button>
    </div>
  );
}
