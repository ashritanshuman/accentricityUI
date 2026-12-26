"use client";

import React, { useState } from "react";
import { Heart, MessageCircle, Repeat2, Share } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SocialFeedCardProps {
  variant?: "poll" | "quote-post" | "share-sheet";
  className?: string;
}

const POLL_OPTIONS = [
  { id: "a", label: "Tailwind CSS v4 + CSS Vars", votes: 64 },
  { id: "b", label: "CSS Modules + Tokens", votes: 24 },
  { id: "c", label: "Styled Vanilla Extract", votes: 12 },
];

export function SocialFeedCard({ variant = "poll", className }: SocialFeedCardProps) {
  const [votedId, setVotedId] = useState<string | null>(null);
  const [liked, setLiked] = useState(false);

  const totalVotes = POLL_OPTIONS.reduce((s, o) => s + o.votes, 0) + (votedId ? 1 : 0);

  return (
    <article className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs", className)}>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white">
          OU
        </div>
        <div>
          <p className="text-sm font-semibold text-zinc-950">Open UI Community</p>
          <p className="text-xs text-zinc-500">@openuilib · 2h</p>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-zinc-800">
        {variant === "poll"
          ? "Which styling architecture are you shipping in Next.js 15 production apps this quarter?"
          : "Keep component code transparent, local to your repo, and free of hidden wrappers."}
      </p>

      {variant === "poll" && (
        <div className="mt-3 space-y-2">
          {POLL_OPTIONS.map((opt) => {
            const count = opt.votes + (votedId === opt.id ? 1 : 0);
            const pct = Math.round((count / totalVotes) * 100);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setVotedId(opt.id)}
                className={cn(
                  "relative flex w-full items-center justify-between overflow-hidden rounded-xl border px-3 py-2 text-xs font-medium transition-colors",
                  votedId === opt.id ? "border-zinc-900 text-zinc-950" : "border-zinc-200 text-zinc-700 hover:bg-zinc-50",
                )}
              >
                {votedId && (
                  <span
                    aria-hidden="true"
                    style={{ width: `${pct}%` }}
                    className="absolute inset-y-0 left-0 bg-teal-500/15 transition-all"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
                {votedId && <span className="relative z-10 font-mono text-[11px]">{pct}%</span>}
              </button>
            );
          })}
        </div>
      )}

      {variant === "quote-post" && (
        <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-600">
          <strong className="block text-zinc-900">@designsystems</strong>
          Accessibility and keyboard focus belong inside the base component, not an afterthought.
        </div>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs text-zinc-500">
        <button type="button" onClick={() => setLiked((l) => !l)} className="inline-flex items-center gap-1.5 hover:text-rose-600">
          <Heart className={cn("h-4 w-4", liked && "fill-rose-500 text-rose-500")} />
          <span>{liked ? 149 : 148}</span>
        </button>
        <span className="inline-flex items-center gap-1.5">
          <MessageCircle className="h-4 w-4" /> 24
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Repeat2 className="h-4 w-4" /> 19
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Share className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}
