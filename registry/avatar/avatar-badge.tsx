"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type AvatarVariant = "full" | "rounded-md" | "square" | "ring";

export interface AvatarBadgeProps {
  variant?: AvatarVariant;
  status?: "online" | "busy" | "away" | "offline";
  initials?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-9 w-9 text-xs",
  md: "h-12 w-12 text-sm",
  lg: "h-16 w-16 text-base",
};

const STATUS_DOT = {
  online: "bg-emerald-500",
  busy: "bg-rose-500",
  away: "bg-amber-500",
  offline: "bg-zinc-400",
};

export function AvatarBadge({
  variant = "full",
  status = "online",
  initials = "AK",
  size = "md",
  className,
}: AvatarBadgeProps) {
  const shapeClass =
    variant === "square"
      ? "rounded-none"
      : variant === "rounded-md"
        ? "rounded-xl"
        : "rounded-full";

  return (
    <div className={cn("inline-flex items-center gap-4", className)}>
      {(["sm", "md", "lg"] as const).map((sz) => (
        <div key={sz} className="relative inline-flex shrink-0">
          <div
            role="img"
            aria-label={`User avatar ${initials} (${status})`}
            className={cn(
              "flex items-center justify-center font-semibold tracking-tight text-white shadow-xs",
              "bg-gradient-to-br from-teal-600 via-emerald-600 to-zinc-800",
              SIZE_CLASSES[sz === "md" ? size : sz],
              shapeClass,
              variant === "ring" && "ring-2 ring-teal-500 ring-offset-2 ring-offset-white",
            )}
          >
            {initials}
          </div>
          <span
            aria-hidden="true"
            className={cn(
              "absolute bottom-0 right-0 block h-3 w-3 rounded-full border-2 border-white",
              STATUS_DOT[status],
            )}
          />
        </div>
      ))}
    </div>
  );
}
