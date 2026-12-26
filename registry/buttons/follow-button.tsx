"use client";

import React, { useState } from "react";
import { UserCheck, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FollowButtonProps {
  defaultFollowing?: boolean;
  label?: string;
  followingLabel?: string;
  onToggle?: (following: boolean) => void;
  accentColor?: string;
  disabled?: boolean;
  className?: string;
}

export function FollowButton({
  defaultFollowing = false,
  label = "Follow",
  followingLabel = "Following",
  onToggle,
  accentColor,
  disabled = false,
  className,
}: FollowButtonProps) {
  const [following, setFollowing] = useState(defaultFollowing);

  const handleToggle = () => {
    if (disabled) return;
    const next = !following;
    setFollowing(next);
    onToggle?.(next);
  };

  return (
    <button
      type="button"
      aria-pressed={following}
      disabled={disabled}
      onClick={handleToggle}
      style={!following && accentColor ? { backgroundColor: accentColor } : undefined}
      className={cn(
        "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-medium transition-all duration-200 select-none motion-reduce:transition-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
        "disabled:cursor-not-allowed disabled:opacity-50",
        following
          ? "border border-zinc-200 bg-zinc-100 text-zinc-800 hover:bg-zinc-200/70"
          : "bg-zinc-950 text-white hover:bg-zinc-800",
        className,
      )}
    >
      {following ? <UserCheck className="h-4 w-4 text-emerald-600" /> : <UserPlus className="h-4 w-4" />}
      <span>{following ? followingLabel : label}</span>
    </button>
  );
}
