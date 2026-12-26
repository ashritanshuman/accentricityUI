"use client";

import React from "react";
import { Triangle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DeployNotificationProps {
  project?: string;
  branch?: string;
  duration?: string;
  className?: string;
}

export function DeployNotification({
  project = "open-ui-web",
  branch = "main",
  duration = "24s",
  className,
}: DeployNotificationProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-sm items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-xs",
        className,
      )}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white">
        <Triangle className="h-4 w-4 fill-white" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between text-[11px] text-zinc-500">
          <span className="font-semibold text-emerald-600">Production Ready</span>
          <span className="font-mono">{duration}</span>
        </div>
        <p className="mt-0.5 truncate text-xs text-zinc-700">
          <span className="font-semibold text-zinc-950">{project}</span> deployed on{" "}
          <code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-[11px]">{branch}</code>
        </p>
      </div>
    </div>
  );
}
