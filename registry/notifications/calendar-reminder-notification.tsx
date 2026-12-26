"use client";

import React, { useState } from "react";
import { Calendar, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CalendarReminderNotificationProps {
  eventTitle?: string;
  startsIn?: string;
  location?: string;
  className?: string;
}

export function CalendarReminderNotification({
  eventTitle = "Design System Sync",
  startsIn = "in 10 min",
  location = "Room 4B · Video Link",
  className,
}: CalendarReminderNotificationProps) {
  const [snoozed, setSnoozed] = useState(false);

  return (
    <div
      className={cn(
        "flex w-full max-w-sm items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-sm",
        className,
      )}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500 text-white">
        <Calendar className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-rose-600">Calendar</span>
          <span className="font-mono text-zinc-400">{snoozed ? "Snoozed 5m" : startsIn}</span>
        </div>
        <p className="truncate text-sm font-semibold text-zinc-950">{eventTitle}</p>
        <p className="truncate text-xs text-zinc-500">{location}</p>
      </div>
      <button
        type="button"
        onClick={() => setSnoozed((s) => !s)}
        className="shrink-0 rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50"
      >
        {snoozed ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : "Snooze"}
      </button>
    </div>
  );
}
