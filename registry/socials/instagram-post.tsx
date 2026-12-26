"use client";

import React, { useState } from "react";
import { Bookmark, Heart, MessageCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";

export function InstagramPostCard({
  handle = "openui.studio",
  caption = "Morning daylight across our new glass card and surface gradients.",
  className,
}: {
  handle?: string;
  caption?: string;
  className?: string;
}) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <article className={cn("w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs", className)}>
      <div className="flex items-center gap-2.5 px-3.5 py-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 p-0.5">
          <span className="flex h-full w-full items-center justify-center rounded-full bg-white font-mono text-[10px] font-bold text-zinc-900">
            OU
          </span>
        </div>
        <span className="text-xs font-semibold text-zinc-950">{handle}</span>
      </div>
      <div className="aspect-square w-full bg-[radial-gradient(at_30%_25%,#fde68a_0%,transparent_55%),radial-gradient(at_75%_75%,#99f6e4_0%,transparent_55%),#f8fafc] p-6 flex items-end">
        <span className="rounded-lg bg-white/85 px-2.5 py-1 font-mono text-[10px] text-zinc-700 backdrop-blur-xs">
          1080 × 1080
        </span>
      </div>
      <div className="space-y-2 p-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Like post" onClick={() => setLiked((l) => !l)} className="cursor-pointer">
              <Heart className={cn("h-5 w-5", liked ? "fill-rose-500 text-rose-500" : "text-zinc-800")} />
            </button>
            <MessageCircle className="h-5 w-5 text-zinc-800" />
            <Send className="h-5 w-5 text-zinc-800" />
          </div>
          <button type="button" aria-label="Bookmark post" onClick={() => setSaved((s) => !s)} className="cursor-pointer">
            <Bookmark className={cn("h-5 w-5", saved ? "fill-zinc-900 text-zinc-900" : "text-zinc-800")} />
          </button>
        </div>
        <p className="text-xs font-semibold text-zinc-950">{liked ? 342 : 341} likes</p>
        <p className="text-xs text-zinc-700">
          <span className="font-semibold text-zinc-950">{handle}</span> {caption}
        </p>
      </div>
    </article>
  );
}
