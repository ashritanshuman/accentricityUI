"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function UserProfileByline({
  name = "Marcus Aurelius",
  bio = "Writing about resilient interfaces, web typography, and accessible primitives.",
  className,
}: {
  name?: string;
  bio?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex w-full max-w-md items-center gap-4 rounded-2xl border border-stone-200 bg-[#fbf8f3] p-5", className)}>
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-stone-900 font-serif-editorial text-xl text-white">
        MA
      </div>
      <div>
        <h3 className="font-serif-editorial text-xl text-stone-950">{name}</h3>
        <p className="mt-0.5 text-xs leading-relaxed text-stone-600">{bio}</p>
      </div>
    </div>
  );
}
