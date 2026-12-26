"use client";

import React, { useState } from "react";
import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BookmarkSaveButtonProps {
  defaultSaved?: boolean;
  label?: string;
  savedLabel?: string;
  onToggle?: (saved: boolean) => void;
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

export function BookmarkSaveButton({
  defaultSaved = false,
  label = "Save",
  savedLabel = "Saved",
  onToggle,
  disabled = false,
  radius = "md",
  className,
}: BookmarkSaveButtonProps) {
  const [saved, setSaved] = useState(defaultSaved);

  const toggle = () => {
    if (disabled) return;
    const next = !saved;
    setSaved(next);
    onToggle?.(next);
  };

  return (
    <button
      type="button"
      aria-pressed={saved}
      disabled={disabled}
      onClick={toggle}
      className={cn(
        "inline-flex h-10 cursor-pointer items-center gap-2 border px-4 text-sm font-medium transition-all duration-200 select-none motion-reduce:transition-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
        "disabled:cursor-not-allowed disabled:opacity-50",
        saved
          ? "border-amber-200 bg-amber-50 text-amber-800 shadow-xs"
          : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
        RADIUS_MAP[radius],
        className,
      )}
    >
      <Bookmark
        className={cn(
          "h-4 w-4 transition-transform duration-200 motion-reduce:transition-none",
          saved ? "scale-110 fill-amber-500 text-amber-600" : "text-zinc-500",
        )}
      />
      <span>{saved ? savedLabel : label}</span>
    </button>
  );
}
