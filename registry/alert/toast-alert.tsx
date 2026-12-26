"use client";

import React, { useState } from "react";
import { Bell, CheckCircle2, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastAlertVariant = "success-toast" | "notification" | "info-action";

export interface ToastAlertProps {
  variant?: ToastAlertVariant;
  title?: string;
  className?: string;
}

export function ToastAlert({
  variant = "success-toast",
  title,
  className,
}: ToastAlertProps) {
  const [visible, setVisible] = useState(true);
  const [undoCount, setUndoCount] = useState(0);

  if (!visible) {
    return (
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="inline-flex h-9 items-center gap-2 rounded-lg bg-zinc-900 px-3.5 text-xs font-medium text-white hover:bg-zinc-800"
      >
        Show Toast
      </button>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex w-full max-w-md items-center justify-between gap-3 rounded-xl border p-3.5 shadow-md transition-all",
        variant === "notification"
          ? "border-zinc-800 bg-zinc-950 text-zinc-50"
          : "border-zinc-200 bg-white text-zinc-900",
        className,
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        {variant === "success-toast" && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
          </span>
        )}
        {variant === "notification" && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-teal-400">
            <Bell className="h-4 w-4" />
          </span>
        )}
        {variant === "info-action" && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
            <Sparkles className="h-4 w-4" />
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">
            {title ||
              (variant === "notification"
                ? "New deployment ready on preview URL"
                : variant === "info-action"
                  ? "Component archived to drafts"
                  : "Saved to design system library")}
          </p>
          <p className={cn("truncate text-xs", variant === "notification" ? "text-zinc-400" : "text-zinc-500")}>
            {undoCount > 0 ? `Action undone (${undoCount})` : "Just now · Keyboard accessible"}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {variant === "info-action" && (
          <button
            type="button"
            onClick={() => setUndoCount((c) => c + 1)}
            className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-800 hover:bg-zinc-200"
          >
            Undo
          </button>
        )}
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Close toast"
          className={cn(
            "rounded-md p-1 transition-colors",
            variant === "notification"
              ? "text-zinc-400 hover:bg-zinc-800 hover:text-white"
              : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-800",
          )}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
