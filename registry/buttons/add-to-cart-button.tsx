"use client";

import React, { forwardRef, useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react";
import { Check, Loader2, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

type Phase = "idle" | "loading" | "added";

export interface AddToCartButtonProps extends ComponentPropsWithoutRef<"button"> {
  label?: string;
  loadingLabel?: string;
  addedLabel?: string;
  loadingMs?: number;
  resetMs?: number;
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

export const AddToCartButton = forwardRef<HTMLButtonElement, AddToCartButtonProps>(
  (
    {
      className,
      label = "Add to cart",
      loadingLabel = "Adding...",
      addedLabel = "Added to cart",
      loadingMs = 1200,
      resetMs = 1600,
      accentColor = "#d97706",
      radius = "md",
      onClick,
      disabled,
      style,
      ...props
    },
    ref,
  ) => {
    const [phase, setPhase] = useState<Phase>("idle");
    const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

    useEffect(() => {
      const activeTimers = timers.current;
      return () => {
        activeTimers.forEach((id) => clearTimeout(id));
      };
    }, []);

    const idle = phase === "idle";
    const loading = phase === "loading";
    const added = phase === "added";

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (!idle || disabled) return;
      setPhase("loading");
      timers.current.push(
        setTimeout(() => setPhase("added"), loadingMs),
        setTimeout(() => setPhase("idle"), loadingMs + resetMs),
      );
    };

    return (
      <button
        ref={ref}
        type="button"
        data-slot="add-to-cart-button"
        data-phase={phase}
        disabled={disabled || !idle}
        aria-busy={loading || undefined}
        onClick={handleClick}
        style={idle && accentColor ? { backgroundColor: accentColor, ...style } : style}
        className={cn(
          "inline-flex h-12 min-w-44 items-center justify-center gap-2 px-5 font-sans text-sm font-semibold outline-none select-none",
          "transition-[background-color,box-shadow,color,transform] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
          "disabled:cursor-default",
          idle &&
            "cursor-pointer bg-amber-600 text-white shadow-[0_1px_1px_rgba(0,0,0,0.35),0_4px_8px_rgba(0,0,0,0.24),inset_0_1px_2px_rgba(255,255,255,0.2),inset_0_-3px_6px_rgba(0,0,0,0.35)] hover:brightness-110 active:translate-y-0.5",
          loading &&
            "bg-zinc-900 text-zinc-300 shadow-[0_1px_2px_rgba(0,0,0,0.25),inset_0_2px_6px_rgba(0,0,0,0.55)]",
          added &&
            "bg-emerald-600 text-white shadow-[0_4px_12px_rgba(5,150,105,0.3),inset_0_1px_2px_rgba(255,255,255,0.2)]",
          disabled && "opacity-50 cursor-not-allowed",
          RADIUS_MAP[radius],
          className,
        )}
        {...props}
      >
        <span className="relative h-4 w-4 shrink-0">
          <ShoppingBag
            className={cn(
              "absolute inset-0 h-4 w-4 transition-opacity duration-200 motion-reduce:transition-none",
              idle ? "opacity-100" : "opacity-0",
            )}
          />
          <Loader2
            className={cn(
              "absolute inset-0 h-4 w-4 animate-spin transition-opacity duration-200 motion-reduce:animate-none motion-reduce:transition-none",
              loading ? "opacity-100" : "opacity-0",
            )}
          />
          <Check
            className={cn(
              "absolute inset-0 h-4 w-4 transition-opacity duration-200 motion-reduce:transition-none",
              added ? "opacity-100" : "opacity-0",
            )}
          />
        </span>
        <span>{idle ? label : loading ? loadingLabel : addedLabel}</span>
      </button>
    );
  },
);
AddToCartButton.displayName = "AddToCartButton";
