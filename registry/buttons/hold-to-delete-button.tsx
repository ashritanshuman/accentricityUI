"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HoldToDeleteButtonProps {
  label?: string;
  holdingLabel?: string;
  deletedLabel?: string;
  holdMs?: number;
  onConfirm?: () => void;
  disabled?: boolean;
  radius?: "none" | "sm" | "md" | "lg" | "full";
  className?: string;
}

const RADIUS_MAP = {
  none: "rounded-none",
  sm: "rounded-md",
  md: "rounded-xl",
  lg: "rounded-2xl",
  full: "rounded-full",
};

export function HoldToDeleteButton({
  label = "Hold to delete",
  holdingLabel = "Keep holding...",
  deletedLabel = "Deleted",
  holdMs = 1200,
  onConfirm,
  disabled = false,
  radius = "md",
  className,
}: HoldToDeleteButtonProps) {
  const [progress, setProgress] = useState(0);
  const [deleted, setDeleted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopHold = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (!deleted) setProgress(0);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const startHold = () => {
    if (disabled || deleted) return;
    const start = Date.now();
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / holdMs) * 100);
      setProgress(pct);
      if (pct >= 100) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
        setDeleted(true);
        onConfirm?.();
        resetTimerRef.current = setTimeout(() => {
          setDeleted(false);
          setProgress(0);
        }, 1600);
      }
    }, 24);
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={startHold}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) startHold();
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") stopHold();
      }}
      aria-label={label}
      className={cn(
        "relative inline-flex h-11 min-w-44 cursor-pointer items-center justify-center gap-2 overflow-hidden border px-5 text-sm font-semibold select-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600",
        "disabled:cursor-not-allowed disabled:opacity-50",
        deleted
          ? "border-red-600 bg-red-600 text-white"
          : "border-red-200 bg-red-50 text-red-700 hover:bg-red-100/70",
        RADIUS_MAP[radius],
        className,
      )}
    >
      {!deleted && (
        <span
          aria-hidden="true"
          style={{ width: `${progress}%` }}
          className="absolute inset-y-0 left-0 bg-red-600/20 transition-none"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {deleted ? <Check className="h-4 w-4" /> : <Trash2 className="h-4 w-4" />}
        <span>{deleted ? deletedLabel : progress > 0 ? holdingLabel : label}</span>
      </span>
    </button>
  );
}
