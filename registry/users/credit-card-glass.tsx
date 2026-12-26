"use client";

import React from "react";
import { Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

export function CreditCardGlass({
  holder = "ARIA CHEN",
  last4 = "4242",
  expiry = "09/29",
  className,
}: {
  holder?: string;
  last4?: string;
  expiry?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-48 w-80 flex-col justify-between rounded-3xl border border-white/30 bg-gradient-to-br from-zinc-900 via-teal-900 to-zinc-950 p-6 text-white shadow-xl backdrop-blur-md transition-shadow hover:shadow-2xl",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <div className="h-7 w-10 rounded-md bg-amber-300/85" />
        <Wifi className="h-4 w-4 rotate-90 text-white/75" />
      </div>
      <p className="font-mono text-lg tracking-widest">•••• •••• •••• {last4}</p>
      <div className="flex items-end justify-between font-mono text-xs">
        <div>
          <p className="text-[9px] text-white/60">CARD HOLDER</p>
          <p className="font-semibold">{holder}</p>
        </div>
        <div>
          <p className="text-[9px] text-white/60">EXPIRES</p>
          <p className="font-semibold">{expiry}</p>
        </div>
      </div>
    </div>
  );
}
