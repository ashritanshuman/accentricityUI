"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SystemAlertProps {
  title?: string;
  description?: string;
  className?: string;
}

export function SystemAlert({
  title = "Storage Almost Full",
  description = "92% of local workspace cache is in use.",
  className,
}: SystemAlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex w-full max-w-sm items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5",
        className,
      )}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
        <AlertTriangle className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs text-zinc-700">
          <span className="font-semibold text-zinc-950">{title}:</span> {description}
        </p>
      </div>
    </div>
  );
}
