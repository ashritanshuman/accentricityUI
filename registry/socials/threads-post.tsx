"use client";

import React, { useState } from "react";
import { Heart, MessageCircle, Repeat2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThreadsPostCard({
  handle = "openui",
  text = "Small details matter: tabular-nums on timers, aria-pressed on toggles, and reduced-motion fallbacks.",
  className,
}: {
  handle?: string;
  text?: string;
  className?: string;
}) {
  const [liked, setLiked] = useState(false);

  return (
    <article className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs", className)}>
      <div className="flex gap-3">
        <div className="flex flex-col items-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950 font-mono text-xs font-semibold text-white">
            OU
          </div>
          <div className="mt-1.5 w-0.5 flex-1 bg-zinc-200" />
        </div>
        <div className="flex-1 space-y-2 pb-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-zinc-950">{handle}</span>
            <span className="text-zinc-400">2h</span>
          </div>
          <p className="text-sm leading-relaxed text-zinc-800">{text}</p>
          <div className="flex items-center gap-4 pt-1 text-zinc-600">
            <button type="button" onClick={() => setLiked((l) => !l)} className="flex cursor-pointer items-center gap-1 text-xs">
              <Heart className={cn("h-4 w-4", liked && "fill-rose-500 text-rose-500")} />
              {liked ? 95 : 94}
            </button>
            <span className="flex items-center gap-1 text-xs"><MessageCircle className="h-4 w-4" /> 12</span>
            <span className="flex items-center gap-1 text-xs"><Repeat2 className="h-4 w-4" /> 8</span>
          </div>
        </div>
      </div>
    </article>
  );
}
