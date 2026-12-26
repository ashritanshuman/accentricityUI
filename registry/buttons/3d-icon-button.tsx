"use client";

import React, { forwardRef, type ComponentPropsWithoutRef } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ThreeDIconButtonProps extends ComponentPropsWithoutRef<"button"> {
  label?: string;
  variant?: "solid" | "soft" | "muted";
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

export const ThreeDIconButton = forwardRef<HTMLButtonElement, ThreeDIconButtonProps>(
  (
    {
      children,
      label = "Trigger action",
      variant = "solid",
      accentColor = "#d97706",
      radius = "md",
      className,
      style,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type="button"
        aria-label={label}
        title={label}
        style={accentColor && variant === "solid" ? { backgroundColor: accentColor, ...style } : style}
        className={cn(
          "inline-flex h-11 w-11 cursor-pointer items-center justify-center transition-all duration-150 select-none motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
          "disabled:cursor-not-allowed disabled:opacity-50",
          variant === "solid" &&
            "bg-amber-600 text-white shadow-[0_4px_0_rgba(0,0,0,0.28),0_6px_12px_rgba(0,0,0,0.18)] hover:brightness-110 active:translate-y-[3px] active:shadow-[0_1px_0_rgba(0,0,0,0.28)]",
          variant === "soft" &&
            "border border-zinc-200 bg-white text-zinc-900 shadow-[0_4px_0_#e4e4e7] hover:bg-zinc-50 active:translate-y-[3px] active:shadow-[0_1px_0_#e4e4e7]",
          variant === "muted" &&
            "border border-zinc-200 bg-zinc-100 text-zinc-800 shadow-[0_4px_0_#d4d4d8] hover:bg-zinc-200/70 active:translate-y-[3px] active:shadow-[0_1px_0_#d4d4d8]",
          RADIUS_MAP[radius],
          className,
        )}
        {...props}
      >
        {children ?? <Sparkles className="h-4 w-4" />}
      </button>
    );
  },
);
ThreeDIconButton.displayName = "ThreeDIconButton";
