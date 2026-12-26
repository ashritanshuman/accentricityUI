"use client";

import React from "react";
import { Lock, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BrowserMockupCardProps {
  theme?: "light" | "dark" | "transparent";
  urlText?: string;
  children?: React.ReactNode;
  className?: string;
}

export function BrowserMockupCard({
  theme = "light",
  urlText = "https://openui.dev/components",
  children,
  className,
}: BrowserMockupCardProps) {
  const dark = theme === "dark";
  const transparent = theme === "transparent";

  return (
    <div
      className={cn(
        "w-full max-w-xl overflow-hidden rounded-2xl border shadow-lg",
        dark
          ? "border-zinc-800 bg-zinc-950 text-zinc-100"
          : transparent
            ? "border-zinc-300/70 bg-white/50 text-zinc-900 backdrop-blur-md"
            : "border-zinc-200 bg-white text-zinc-950",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-3 border-b px-4 py-2.5",
          dark ? "border-zinc-800 bg-zinc-900" : "border-zinc-200/80 bg-zinc-50/80",
        )}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div
          className={cn(
            "flex max-w-xs flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-[11px]",
            dark
              ? "border-zinc-700 bg-zinc-950 text-zinc-300"
              : "border-zinc-200 bg-white text-zinc-600",
          )}
        >
          <Lock className="h-3 w-3 shrink-0 text-emerald-600" />
          <span className="truncate">{urlText}</span>
        </div>
        <RotateCw className="h-3.5 w-3.5 text-zinc-400" />
      </div>

      <div className="min-h-[200px] p-6">
        {children ?? (
          <div className="flex h-full flex-col justify-center space-y-2 text-center">
            <p className="font-mono text-xs uppercase tracking-wider text-teal-600">
              {theme} Chrome
            </p>
            <h4 className="text-xl font-semibold">Web Preview Frame</h4>
            <p className="mx-auto max-w-sm text-xs opacity-70">
              Wrap product screenshots, interactive embeds, or landing pages in crisp browser chrome.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
