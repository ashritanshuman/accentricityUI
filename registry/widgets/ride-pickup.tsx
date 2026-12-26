"use client";

import React from "react";
import { Car } from "lucide-react";
import { cn } from "@/lib/utils";

export function RidePickupWidget({
  provider = "Ride Share",
  eta = "3 min away",
  plate = "7UI-904",
  vehicle = "Silver Sedan",
  className,
}: {
  provider?: string;
  eta?: string;
  plate?: string;
  vehicle?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-72 rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {provider}
        </span>
        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
          {eta}
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xl font-bold tracking-wide text-zinc-950">{plate}</p>
          <p className="text-xs text-zinc-500">{vehicle}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-800">
          <Car className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
