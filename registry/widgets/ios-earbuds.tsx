"use client";

import React from "react";
import { Headphones } from "lucide-react";
import { cn } from "@/lib/utils";

export function IosEarbudsWidget({
  deviceName = "Studio Pods Pro",
  battery = 86,
  connected = true,
  className,
}: {
  deviceName?: string;
  battery?: number;
  connected?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-40 w-44 flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-4 shadow-xs",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800">
          <Headphones className="h-5 w-5" />
        </div>
        <span className="font-mono text-xs font-semibold text-emerald-700">{battery}%</span>
      </div>
      <div>
        <p className="truncate text-sm font-semibold text-zinc-950">{deviceName}</p>
        <p className="text-xs text-zinc-500">{connected ? "Connected · Spatial" : "Disconnected"}</p>
      </div>
    </div>
  );
}
