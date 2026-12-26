"use client";

import React, { useState } from "react";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export function TwitterProfileCard({
  name = "Nadia Vance",
  handle = "@nadiavance",
  bio = "Building fast interfaces & open-source developer tools.",
  location = "Tokyo, JP",
  className,
}: {
  name?: string;
  handle?: string;
  bio?: string;
  location?: string;
  className?: string;
}) {
  const [following, setFollowing] = useState(false);

  return (
    <div className={cn("w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs", className)}>
      <div className="h-24 bg-gradient-to-tr from-zinc-900 via-zinc-800 to-teal-700" />
      <div className="px-5 pb-5">
        <div className="flex items-end justify-between">
          <div className="-mt-8 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-teal-600 font-mono text-lg font-semibold text-white">
            NV
          </div>
          <button
            type="button"
            onClick={() => setFollowing((f) => !f)}
            className={cn(
              "h-8 cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors",
              following
                ? "border border-zinc-300 bg-white text-zinc-900"
                : "bg-zinc-950 text-white hover:bg-zinc-800",
            )}
          >
            {following ? "Following" : "Follow"}
          </button>
        </div>
        <h3 className="mt-2.5 text-base font-semibold text-zinc-950">{name}</h3>
        <p className="text-xs text-zinc-500">{handle}</p>
        <p className="mt-2 text-xs text-zinc-700">{bio}</p>
        <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-zinc-500">
          <MapPin className="h-3 w-3" /> {location}
        </p>
        <div className="mt-3 flex gap-4 text-xs">
          <span><strong className="text-zinc-950">412</strong> <span className="text-zinc-500">Following</span></span>
          <span><strong className="text-zinc-950">14.2K</strong> <span className="text-zinc-500">Followers</span></span>
        </div>
      </div>
    </div>
  );
}
