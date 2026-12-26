"use client";

import React, { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LikeButtonProps {
  defaultLiked?: boolean;
  initialCount?: number;
  label?: string;
  onToggle?: (liked: boolean, count: number) => void;
  disabled?: boolean;
  className?: string;
}

export function LikeButton({
  defaultLiked = false,
  initialCount = 42,
  label = "Like",
  onToggle,
  disabled = false,
  className,
}: LikeButtonProps) {
  const [liked, setLiked] = useState(defaultLiked);
  const [count, setCount] = useState(initialCount);

  const toggle = () => {
    if (disabled) return;
    const next = !liked;
    const nextCount = next ? count + 1 : Math.max(0, count - 1);
    setLiked(next);
    setCount(nextCount);
    onToggle?.(next, nextCount);
  };

  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={`${label}, ${count} likes`}
      disabled={disabled}
      onClick={toggle}
      className={cn(
        "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-all duration-200 select-none motion-reduce:transition-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
        "disabled:cursor-not-allowed disabled:opacity-50",
        liked
          ? "border-rose-200 bg-rose-50 text-rose-600"
          : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
        className,
      )}
    >
      <Heart
        className={cn(
          "h-4 w-4 transition-transform duration-200 motion-reduce:transition-none",
          liked ? "scale-110 fill-rose-500 text-rose-500" : "text-zinc-500",
        )}
      />
      <span className="font-mono text-xs tabular-nums">{count}</span>
    </button>
  );
}
