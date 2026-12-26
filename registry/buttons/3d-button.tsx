"use client";

import React, { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export type ThreeDButtonVariant = "solid" | "soft" | "muted";
export type ThreeDButtonSize = "sm" | "md" | "lg" | "icon";

export interface ThreeDButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ThreeDButtonVariant;
  size?: ThreeDButtonSize;
  label?: string;
  accentColor?: string;
  radius?: "none" | "sm" | "md" | "lg" | "full";
}

const VARIANT_CLASSES: Record<ThreeDButtonVariant, string> = {
  solid:
    "bg-amber-600 text-white shadow-[0_4px_0_rgba(0,0,0,0.28),0_6px_12px_rgba(0,0,0,0.18)] hover:brightness-110 active:translate-y-[3px] active:shadow-[0_1px_0_rgba(0,0,0,0.28),0_2px_4px_rgba(0,0,0,0.15)]",
  soft:
    "bg-white text-zinc-900 border border-zinc-200 shadow-[0_4px_0_#e4e4e7,0_6px_12px_rgba(0,0,0,0.06)] hover:bg-zinc-50 active:translate-y-[3px] active:shadow-[0_1px_0_#e4e4e7]",
  muted:
    "bg-zinc-100 text-zinc-800 border border-zinc-200 shadow-[0_4px_0_#d4d4d8] hover:bg-zinc-200/70 active:translate-y-[3px] active:shadow-[0_1px_0_#d4d4d8]",
};

const SIZE_CLASSES: Record<ThreeDButtonSize, string> = {
  sm: "h-8 px-3.5 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-base",
  icon: "h-10 w-10 p-0",
};

const RADIUS_CLASSES = {
  none: "rounded-none",
  sm: "rounded-md",
  md: "rounded-xl",
  lg: "rounded-2xl",
  full: "rounded-full",
};

export const ThreeDButton = forwardRef<HTMLButtonElement, ThreeDButtonProps>(
  (
    {
      children,
      label = "Press Me",
      variant = "solid",
      size = "md",
      accentColor = "#d97706",
      radius = "md",
      className,
      style,
      disabled,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        style={
          accentColor && variant === "solid"
            ? { backgroundColor: accentColor, ...style }
            : style
        }
        className={cn(
          "inline-flex cursor-pointer items-center justify-center gap-2 font-medium transition-all duration-150 select-none motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
          "disabled:cursor-not-allowed disabled:opacity-50",
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          RADIUS_CLASSES[radius],
          className,
        )}
        {...props}
      >
        {children ?? label}
      </button>
    );
  },
);
ThreeDButton.displayName = "ThreeDButton";
