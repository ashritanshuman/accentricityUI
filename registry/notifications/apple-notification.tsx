"use client";

import React, { useState } from "react";
import { Bell, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AppleNotificationProps {
  appName?: string;
  sender?: string;
  message?: string;
  timeAgo?: string;
  className?: string;
}

export function AppleNotification({
  appName = "Messages",
  sender = "Elena Vance",
  message = "Just pushed the updated tokens for the component playground.",
  timeAgo = "now",
  className,
}: AppleNotificationProps) {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return (
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Replay Notification
      </button>
    );
  }

  return (
    <div
      role="status"
      className={cn(
        "flex w-full max-w-sm items-start gap-3 rounded-2xl border border-white/60 bg-white/85 p-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.1)] backdrop-blur-xl",
        className,
      )}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
        <Bell className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between text-[11px] text-zinc-500">
          <span className="font-semibold uppercase tracking-wide">{appName}</span>
          <span>{timeAgo}</span>
        </div>
        <p className="mt-0.5 text-sm font-semibold text-zinc-950">{sender}</p>
        <p className="mt-0.5 line-clamp-2 text-xs text-zinc-600">{message}</p>
      </div>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => setVisible(false)}
        className="rounded-full p-1 text-zinc-400 hover:bg-zinc-200/60 hover:text-zinc-700"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
