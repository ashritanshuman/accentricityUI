"use client";

import React, { useState } from "react";
import { MessageSquare, Repeat2, Send, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function LinkedInPostCard({
  author = "Aria Chen",
  headline = "Principal Design Systems Engineer",
  body = "Clean UI libraries thrive on restraint: neutral surfaces, predictable keyboard focus, and copy-ready TypeScript files.",
  className,
}: {
  author?: string;
  headline?: string;
  body?: string;
  className?: string;
}) {
  const [liked, setLiked] = useState(false);

  return (
    <article className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs", className)}>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-700 font-semibold text-white">
          AC
        </div>
        <div>
          <h3 className="text-sm font-semibold text-zinc-950">{author}</h3>
          <p className="text-xs text-zinc-500">{headline}</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-zinc-800">{body}</p>
      <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
        <p className="text-xs font-semibold text-zinc-900">Open UI Library — 207 Components</p>
        <p className="mt-0.5 text-[11px] text-zinc-500">openui.dev · MIT Licensed</p>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2 text-xs text-zinc-600">
        <button
          type="button"
          onClick={() => setLiked((l) => !l)}
          className={cn("flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 hover:bg-zinc-50", liked && "font-semibold text-sky-700")}
        >
          <ThumbsUp className="h-3.5 w-3.5" /> Like
        </button>
        <span className="flex items-center gap-1.5 px-2.5 py-1.5"><MessageSquare className="h-3.5 w-3.5" /> Comment</span>
        <span className="flex items-center gap-1.5 px-2.5 py-1.5"><Repeat2 className="h-3.5 w-3.5" /> Repost</span>
        <span className="flex items-center gap-1.5 px-2.5 py-1.5"><Send className="h-3.5 w-3.5" /> Send</span>
      </div>
    </article>
  );
}
