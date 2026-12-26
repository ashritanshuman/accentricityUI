"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type AnnotationVariant = "underline" | "highlight" | "box" | "circle";

export function AnnotatedText({
  text = "production-ready UI",
  variant = "underline",
  color = "#0f766e",
  className,
}: {
  text?: string;
  variant?: AnnotationVariant;
  color?: string;
  className?: string;
}) {
  return (
    <p className={cn("text-lg font-medium text-zinc-900", className)}>
      Build{" "}
      <span
        style={{
          textDecorationColor: variant === "underline" ? color : undefined,
          backgroundColor: variant === "highlight" ? `${color}22` : undefined,
          borderColor: variant === "box" || variant === "circle" ? color : undefined,
        }}
        className={cn(
          "relative inline-block px-1 font-semibold",
          variant === "underline" && "underline decoration-wavy decoration-2 underline-offset-4",
          variant === "highlight" && "rounded",
          variant === "box" && "border-2",
          variant === "circle" && "rounded-full border-2 px-3",
        )}
      >
        {text}
      </span>{" "}
      without lock-in.
    </p>
  );
}
