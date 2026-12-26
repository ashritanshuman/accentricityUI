"use client";

import React from "react";
import { BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function BlobProfileCard({
  name = "Sora Tanaka",
  handle = "@sora.ui",
  role = "Design Engineer",
  className,
}: {
  name?: string;
  handle?: string;
  role?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex w-64 flex-col items-center rounded-3xl border border-zinc-200 bg-white p-6 text-center shadow-xs",
        className,
      )}
    >
      <div
        className="flex h-24 w-24 items-center justify-center bg-gradient-to-br from-teal-500 via-emerald-500 to-cyan-600 text-xl font-semibold text-white shadow-md"
        style={{ borderRadius: "62% 38% 46% 54% / 60% 63% 37% 40%" }}
      >
        ST
      </div>
      <div className="mt-4 flex items-center gap-1">
        <h3 className="text-base font-semibold text-zinc-950">{name}</h3>
        <BadgeCheck className="h-4 w-4 text-sky-500" />
      </div>
      <p className="font-mono text-xs text-zinc-500">{handle}</p>
      <span className="mt-3 rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-medium text-zinc-700">
        {role}
      </span>
    </div>
  );
}
