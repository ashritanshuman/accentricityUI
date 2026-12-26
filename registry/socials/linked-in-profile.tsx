"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export function LinkedInProfileCard({
  name = "Devon Park",
  headline = "Staff Frontend Architect · TypeScript & Design Systems",
  connections = "500+ connections",
  className,
}: {
  name?: string;
  headline?: string;
  connections?: string;
  className?: string;
}) {
  const [connected, setConnected] = useState(false);

  return (
    <div className={cn("w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs", className)}>
      <div className="h-20 bg-gradient-to-r from-sky-700 via-teal-600 to-emerald-600" />
      <div className="px-5 pb-5">
        <div className="-mt-9 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-zinc-900 font-mono text-lg font-semibold text-white">
          DP
        </div>
        <h3 className="mt-2.5 text-base font-semibold text-zinc-950">{name}</h3>
        <p className="mt-0.5 text-xs text-zinc-600">{headline}</p>
        <p className="mt-2 text-xs font-medium text-sky-700">{connections}</p>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => setConnected((c) => !c)}
            className={cn(
              "h-9 flex-1 cursor-pointer rounded-full text-xs font-semibold transition-colors",
              connected
                ? "border border-zinc-300 bg-white text-zinc-800"
                : "bg-sky-700 text-white hover:bg-sky-800",
            )}
          >
            {connected ? "Pending" : "Connect"}
          </button>
          <button
            type="button"
            className="h-9 flex-1 cursor-pointer rounded-full border border-sky-700 text-xs font-semibold text-sky-700 hover:bg-sky-50"
          >
            Message
          </button>
        </div>
      </div>
    </div>
  );
}
