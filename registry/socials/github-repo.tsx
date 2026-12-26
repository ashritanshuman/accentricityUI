"use client";

import React, { useState } from "react";
import { GitFork, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function GithubRepoCard({
  owner = "open-ui-library",
  repo = "components",
  description = "207 accessible, copy-paste React & Tailwind CSS v4 UI components.",
  language = "TypeScript",
  initialStars = 1240,
  forks = 148,
  className,
}: {
  owner?: string;
  repo?: string;
  description?: string;
  language?: string;
  initialStars?: number;
  forks?: number;
  className?: string;
}) {
  const [starred, setStarred] = useState(false);
  const stars = starred ? initialStars + 1 : initialStars;

  return (
    <div className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-zinc-500">{owner}/</p>
          <h3 className="text-base font-semibold text-zinc-950">{repo}</h3>
        </div>
        <button
          type="button"
          aria-pressed={starred}
          onClick={() => setStarred((s) => !s)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
            starred
              ? "border-amber-200 bg-amber-50 text-amber-800"
              : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100",
          )}
        >
          <Star className={cn("h-3.5 w-3.5", starred && "fill-amber-500 text-amber-500")} />
          {starred ? "Starred" : "Star"}
          <span className="font-mono">{stars}</span>
        </button>
      </div>
      <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">{description}</p>
      <div className="mt-4 flex items-center gap-4 text-xs text-zinc-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
          {language}
        </span>
        <span className="inline-flex items-center gap-1">
          <GitFork className="h-3.5 w-3.5" /> {forks}
        </span>
      </div>
    </div>
  );
}
