"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const TRACKS = [
  { id: "1", title: "Paper Surfaces", artist: "Sora", duration: "3:18" },
  { id: "2", title: "Glass Telemetry", artist: "Kestrel", duration: "2:54" },
  { id: "3", title: "Quiet Grid", artist: "Mori", duration: "4:02" },
];

export function MusicPlaylistCard({ className }: { className?: string }) {
  const [playingId, setPlayingId] = useState<string | null>("1");

  return (
    <div className={cn("w-full max-w-sm rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs", className)}>
      <div className="flex items-center gap-3 border-b border-zinc-100 pb-4">
        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-teal-500 to-zinc-900" />
        <div>
          <h3 className="text-sm font-semibold text-zinc-950">Deep Focus Mix</h3>
          <p className="text-xs text-zinc-500">3 tracks · 10 min</p>
        </div>
      </div>
      <ul className="mt-3 space-y-1">
        {TRACKS.map((t) => {
          const active = playingId === t.id;
          return (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => setPlayingId(active ? null : t.id)}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors",
                  active ? "bg-zinc-100" : "hover:bg-zinc-50",
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 text-white">
                    {active ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  </span>
                  <div>
                    <p className="font-semibold text-zinc-900">{t.title}</p>
                    <p className="text-[11px] text-zinc-500">{t.artist}</p>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-zinc-400">{t.duration}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
