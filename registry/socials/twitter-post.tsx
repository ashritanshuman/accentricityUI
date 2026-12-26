"use client";

import React, { useState } from "react";
import { Heart, MessageCircle, Repeat2, Share } from "lucide-react";
import { cn } from "@/lib/utils";

export function TwitterPostCard({
  name = "Open UI",
  handle = "@openuilib",
  text = "Every component in Open UI Library is MIT-licensed, TypeScript-strict, and copy-paste ready with Tailwind v4.",
  className,
}: {
  name?: string;
  handle?: string;
  text?: string;
  className?: string;
}) {
  const [liked, setLiked] = useState(false);

  return (
    <article className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs", className)}>
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-900 font-mono text-xs font-semibold text-white">
          OU
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="font-semibold text-zinc-950">{name}</span>
            <span className="text-zinc-500">{handle} · 4h</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-800">{text}</p>
          <div className="mt-3 flex items-center justify-between pr-6 text-xs text-zinc-500">
            <span className="flex items-center gap-1.5"><MessageCircle className="h-3.5 w-3.5" /> 14</span>
            <span className="flex items-center gap-1.5"><Repeat2 className="h-3.5 w-3.5" /> 32</span>
            <button
              type="button"
              onClick={() => setLiked((l) => !l)}
              className={cn("flex cursor-pointer items-center gap-1.5", liked && "text-rose-600")}
            >
              <Heart className={cn("h-3.5 w-3.5", liked && "fill-rose-500 text-rose-500")} />
              {liked ? 215 : 214}
            </button>
            <Share className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>
    </article>
  );
}
