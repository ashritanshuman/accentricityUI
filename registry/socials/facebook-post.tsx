"use client";

import React, { useState } from "react";
import { MessageCircle, Share2, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function FacebookPostCard({
  author = "Open UI Community",
  timeAgo = "2 hrs ago",
  content = "Released 30+ new pure CSS gradients and patterns with zero image payloads and built-in reduced-motion support.",
  className,
}: {
  author?: string;
  timeAgo?: string;
  content?: string;
  className?: string;
}) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(128);

  return (
    <article className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs", className)}>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
          OU
        </div>
        <div>
          <h3 className="text-sm font-semibold text-zinc-950">{author}</h3>
          <p className="text-xs text-zinc-500">{timeAgo} · Public</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-zinc-800">{content}</p>
      <div className="mt-3 flex items-center justify-between border-y border-zinc-100 py-2 text-xs text-zinc-500">
        <span>{likes} reactions</span>
        <span>18 comments · 9 shares</span>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1">
        <button
          type="button"
          onClick={() => {
            setLiked((l) => !l);
            setLikes((c) => (liked ? c - 1 : c + 1));
          }}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium hover:bg-zinc-50",
            liked ? "text-blue-600" : "text-zinc-600",
          )}
        >
          <ThumbsUp className="h-4 w-4" /> Like
        </button>
        <button type="button" className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-50">
          <MessageCircle className="h-4 w-4" /> Comment
        </button>
        <button type="button" className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-50">
          <Share2 className="h-4 w-4" /> Share
        </button>
      </div>
    </article>
  );
}
