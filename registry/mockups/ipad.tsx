"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type IpadVariant = "space-gray" | "space-black" | "silver" | "starlight" | "blue" | "purple" | "pink" | "yellow";

export interface IpadMockupCardProps {
  variant?: IpadVariant;
  showCamera?: boolean;
  children?: React.ReactNode;
  className?: string;
}

const FINISH: Record<IpadVariant, string> = {
  "space-gray": "from-zinc-400 to-zinc-600",
  "space-black": "from-zinc-700 to-zinc-900",
  silver: "from-zinc-200 to-zinc-400",
  starlight: "from-stone-200 to-amber-200",
  blue: "from-sky-300 to-blue-500",
  purple: "from-purple-300 to-violet-500",
  pink: "from-pink-300 to-rose-400",
  yellow: "from-amber-200 to-yellow-400",
};

export function IpadMockupCard({
  variant = "space-gray",
  showCamera = true,
  children,
  className,
}: IpadMockupCardProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[440px] rounded-[28px] bg-gradient-to-b p-[3px] shadow-xl select-none",
        FINISH[variant] ?? FINISH["space-gray"],
        className,
      )}
    >
      <div className="relative rounded-[25px] bg-zinc-950 p-3">
        {showCamera && (
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-zinc-700"
          />
        )}
        <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-white text-zinc-950">
          {children ?? (
            <div className="flex h-full flex-col justify-between p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Tablet Viewport
                </span>
                <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium capitalize text-zinc-700">
                  {variant}
                </span>
              </div>
              <div>
                <h4 className="text-xl font-semibold">Open UI Canvas</h4>
                <p className="mt-1 text-xs text-zinc-500">
                  Aspect-locked 4:3 tablet display slot built with layered CSS hardware bezels.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
