"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function EditorialStaffProfile({
  index = "01",
  name = "Hannah Sato",
  role = "EXECUTIVE EDITOR",
  className,
}: {
  index?: string;
  name?: string;
  role?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex w-full max-w-md items-center justify-between gap-4 border-y border-zinc-200 py-4", className)}>
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-zinc-400">{index}</span>
        <div>
          <h3 className="font-serif-editorial text-2xl text-zinc-950">{name}</h3>
          <p className="font-mono text-[10px] tracking-widest text-zinc-500">{role}</p>
        </div>
      </div>
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-zinc-900 font-mono text-xs font-semibold text-white">
        HS
      </div>
    </div>
  );
}
