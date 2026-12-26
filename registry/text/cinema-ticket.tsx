"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function CinemaTicket({
  film = "METROPOLIS (4K RESTORATION)",
  venue = "Castro Theatre",
  screen = "01",
  seat = "G12",
  time = "20:15",
  className,
}: {
  film?: string;
  venue?: string;
  screen?: string;
  seat?: string;
  time?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex w-full max-w-md overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-white shadow-xl", className)}>
      <div className="flex-1 p-5">
        <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400">Admit One</p>
        <h3 className="mt-1 font-serif-editorial text-xl tracking-wide">{film}</h3>
        <p className="mt-1 text-xs text-zinc-400">{venue}</p>
        <div className="mt-4 flex gap-5 font-mono text-xs">
          <div><span className="text-[10px] text-zinc-500">SCREEN</span><p>{screen}</p></div>
          <div><span className="text-[10px] text-zinc-500">SEAT</span><p>{seat}</p></div>
          <div><span className="text-[10px] text-zinc-500">TIME</span><p>{time}</p></div>
        </div>
      </div>
      <div className="flex w-20 flex-col items-center justify-center border-l-2 border-dashed border-zinc-800 bg-zinc-900 px-2 text-center font-mono text-[10px] text-zinc-400">
        <span className="-rotate-90 whitespace-nowrap tracking-widest">NO. 00419</span>
      </div>
    </div>
  );
}
