"use client";

import React, { useState } from "react";
import { Bookmark, Clock, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EditorialShowcaseCardProps {
  variant?: "minimal" | "elevated" | "dark-glass";
  className?: string;
}

export function EditorialShowcaseCard({
  variant = "elevated",
  className,
}: EditorialShowcaseCardProps) {
  const [saved, setSaved] = useState(false);
  const dark = variant === "dark-glass";

  return (
    <article
      className={cn(
        "w-full max-w-sm rounded-2xl p-5 transition-all",
        variant === "minimal" && "border border-zinc-200 bg-white",
        variant === "elevated" && "border border-zinc-200 bg-white shadow-md hover:-translate-y-0.5",
        dark && "border border-white/15 bg-zinc-950 text-white shadow-xl",
        className,
      )}
    >
      <div className="flex items-center justify-between text-xs">
        <span className={cn("font-mono uppercase tracking-wider", dark ? "text-teal-400" : "text-teal-700")}>
          Architecture Note
        </span>
        <span className={cn("inline-flex items-center gap-1", dark ? "text-zinc-400" : "text-zinc-500")}>
          <Clock className="h-3 w-3" /> 6 min read
        </span>
      </div>

      <h3 className={cn("mt-3 text-lg font-semibold tracking-tight", dark ? "text-white" : "text-zinc-950")}>
        Composable Design Tokens at Zero Runtime Cost
      </h3>
      <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-zinc-300" : "text-zinc-600")}>
        Learn how hairline borders, semantic CSS variables, and reduced-motion discipline scale cleanly across 200+ components.
      </p>

      <div className={cn("mt-5 flex items-center justify-between border-t pt-4", dark ? "border-white/10" : "border-zinc-100")}>
        <button
          type="button"
          className={cn("inline-flex items-center gap-1 text-xs font-semibold", dark ? "text-white hover:text-teal-300" : "text-zinc-900 hover:text-teal-700")}
        >
          Read summary <ExternalLink className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-label={saved ? "Unsave article" : "Save article"}
          aria-pressed={saved}
          className={cn(
            "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors",
            dark
              ? "bg-white/10 text-zinc-200 hover:bg-white/20"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200",
          )}
        >
          <Bookmark className={cn("h-3.5 w-3.5", saved && "fill-current")} />
          {saved ? "Saved" : "Save"}
        </button>
      </div>
    </article>
  );
}
