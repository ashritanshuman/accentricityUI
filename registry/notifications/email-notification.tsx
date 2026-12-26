"use client";

import React from "react";
import { Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EmailNotificationProps {
  from?: string;
  subject?: string;
  preview?: string;
  className?: string;
}

export function EmailNotification({
  from = "Linear Updates",
  subject = "Sprint 14 summary",
  preview = "18 issues closed, 2 components shipped to production.",
  className,
}: EmailNotificationProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-sm items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-xs",
        className,
      )}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white">
        <Mail className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between text-[11px] text-zinc-500">
          <span className="font-semibold uppercase tracking-wide text-sky-600">Mail</span>
          <span>2m ago</span>
        </div>
        <p className="mt-0.5 truncate text-sm font-semibold text-zinc-950">{from}</p>
        <p className="truncate text-xs text-zinc-600">
          <span className="font-medium text-zinc-800">{subject}</span> — {preview}
        </p>
      </div>
    </div>
  );
}
