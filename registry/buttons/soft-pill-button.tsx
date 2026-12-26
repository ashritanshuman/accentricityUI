"use client";

import React, { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export interface SoftPillButtonProps extends ComponentPropsWithoutRef<"button"> {
  label?: string;
  variant?: "light" | "dark";
  accentColor?: string;
  radius?: "none" | "sm" | "md" | "lg" | "full";
}

const RADIUS_MAP = {
  none: "rounded-none",
  sm: "rounded-md",
  md: "rounded-xl",
  lg: "rounded-2xl",
  full: "rounded-full",
};

export const SoftPillButton = forwardRef<HTMLButtonElement, SoftPillButtonProps>(
  ({ children, label = "Floating Pill", variant = "light", accentColor, radius = "full", className, style, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        style={
          accentColor
            ? variant === "dark"
              ? { backgroundColor: accentColor, ...style }
              : { borderColor: accentColor, color: accentColor, ...style }
            : style
        }
        className={cn(
          "inline-flex h-10 cursor-pointer items-center justify-center gap-2 px-5 text-sm font-medium transition-all duration-150 select-none motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
          "disabled:cursor-not-allowed disabled:opacity-50",
          variant === "light"
            ? "border border-zinc-200/80 bg-white text-zinc-900 shadow-[0_6px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)] active:translate-y-0.5"
            : "bg-zinc-900 text-white shadow-[0_6px_16px_rgba(0,0,0,0.22)] hover:bg-zinc-800 active:translate-y-0.5",
          RADIUS_MAP[radius],
          className,
        )}
        {...props}
      >
        {children ?? label}
      </button>
    );
  },
);
SoftPillButton.displayName = "SoftPillButton";
