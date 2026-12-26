"use client";

import React from "react";
import { Ticket } from "lucide-react";
import { cn } from "@/lib/utils";

export function EventTicketCard({
  title = "Systems Summit 2026",
  date = "DEC 28",
  venue = "Yerba Buena Center · SF",
  seat = "VIP-A14",
  className,
}: {
  title?: string;
  date?: string;
  venue?: string;
  seat?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm", className)}>
      <div className="flex w-28 shrink-0 flex-col justify-between bg-gradient-to-br from-zinc-900 to-teal-800 p-4 text-white">
        <Ticket className="h-5 w-5 text-teal-300" />
        <div>
          <p className="font-mono text-[10px] opacity-75">PASS</p>
          <p className="font-mono text-lg font-bold">{date}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between border-l-2 border-dashed border-zinc-200 p-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-teal-700">VIP Admission</p>
          <h3 className="mt-0.5 text-base font-semibold text-zinc-950">{title}</h3>
          <p className="mt-1 text-xs text-zinc-500">{venue}</p>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-2 font-mono text-xs">
          <span className="text-zinc-400">SEAT</span>
          <span className="font-semibold text-zinc-950">{seat}</span>
        </div>
      </div>
    </div>
  );
}
