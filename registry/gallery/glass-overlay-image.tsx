"use client";

import React, { useState } from "react";
import { Heart, MapPin, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function GlassOverlayImageCard({
  location = "Reykjavík, Iceland",
  title = "Glacial Lagoon",
  className,
}: {
  location?: string;
  title?: string;
  className?: string;
}) {
  const [liked, setLiked] = useState(false);

  return (
    <div className={cn("relative h-72 w-64 overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 via-teal-600 to-zinc-900 p-3 shadow-lg", className)}>
      <div className="flex justify-end gap-1.5">
        <button
          type="button"
          aria-label="Like photo"
          onClick={() => setLiked((l) => !l)}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md"
        >
          <Heart className={cn("h-4 w-4", liked && "fill-rose-400 text-rose-400")} />
        </button>
        <button type="button" aria-label="Share photo" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md">
          <Share2 className="h-4 w-4" />
        </button>
      </div>
      <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/25 bg-white/15 p-3.5 text-white backdrop-blur-md">
        <p className="flex items-center gap-1 text-[11px] text-white/85">
          <MapPin className="h-3 w-3" /> {location}
        </p>
        <h3 className="mt-0.5 text-base font-semibold">{title}</h3>
      </div>
    </div>
  );
}
