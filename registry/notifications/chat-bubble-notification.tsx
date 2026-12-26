"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ChatBubbleNotificationProps {
  sender?: string;
  initials?: string;
  message?: string;
  timestamp?: string;
  className?: string;
}

export function ChatBubbleNotification({
  sender = "Marcus",
  initials = "MC",
  message = "The updated button tokens look super crisp on mobile.",
  timestamp = "12:42 PM",
  className,
}: ChatBubbleNotificationProps) {
  return (
    <div className={cn("flex w-full max-w-sm items-end gap-2.5", className)}>
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-900 font-mono text-xs font-semibold text-white">
        {initials}
      </div>
      <div className="space-y-1">
        <div className="flex items-center gap-2 px-1 text-[11px] text-zinc-500">
          <span className="font-medium text-zinc-700">{sender}</span>
          <span>{timestamp}</span>
        </div>
        <div className="rounded-2xl rounded-bl-sm border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-800 shadow-xs">
          {message}
        </div>
      </div>
    </div>
  );
}
