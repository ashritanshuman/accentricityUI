"use client";

import React, { useState } from "react";
import { CheckCircle2, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ToastNotificationProps {
  message?: string;
  actionLabel?: string;
  className?: string;
}

export function ToastNotification({
  message = "Component tokens saved",
  actionLabel = "Undo",
  className,
}: ToastNotificationProps) {
  const [visible, setVisible] = useState(true);
  const [undone, setUndone] = useState(false);

  if (!visible) {
    return (
      <button
        type="button"
        onClick={() => {
          setVisible(true);
          setUndone(false);
        }}
        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Show toast
      </button>
    );
  }

  return (
    <div
      role="status"
      className={cn(
        "flex w-full max-w-sm items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 shadow-md",
        className,
      )}
    >
      <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-900">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
        <span>{undone ? "Changes reverted" : message}</span>
      </div>
      <div className="flex items-center gap-1.5">
        {!undone && (
          <button
            type="button"
            onClick={() => setUndone(true)}
            className="rounded-md px-2 py-1 text-xs font-semibold text-teal-700 hover:bg-teal-50"
          >
            {actionLabel}
          </button>
        )}
        <button
          type="button"
          aria-label="Dismiss toast"
          onClick={() => setVisible(false)}
          className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
