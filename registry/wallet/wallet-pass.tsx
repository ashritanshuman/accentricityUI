"use client";

import React, { useState } from "react";
import { QrCode } from "lucide-react";
import { cn } from "@/lib/utils";

export function WalletPassCard({
  tier = "OSS MAINTAINER",
  member = "ARIA CHEN",
  expires = "12/28",
  className,
}: {
  tier?: string;
  member?: string;
  expires?: string;
  className?: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-label="Flip wallet pass"
      className={cn(
        "flex h-44 w-72 cursor-pointer flex-col justify-between rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-800 to-teal-800 p-5 text-left text-white shadow-xl transition-transform active:scale-[0.99]",
        className,
      )}
    >
      {flipped ? (
        <div className="flex h-full flex-col items-center justify-center gap-2">
          <div className="rounded-xl bg-white p-2.5 text-zinc-950">
            <QrCode className="h-16 w-16" />
          </div>
          <span className="font-mono text-[10px] text-zinc-300">Tap to flip front</span>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold tracking-widest text-teal-300">
              {tier}
            </span>
            <span className="font-mono text-[10px] text-zinc-300">EXP {expires}</span>
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight">Open UI Pass</p>
            <p className="mt-0.5 font-mono text-xs text-zinc-300">{member}</p>
          </div>
        </>
      )}
    </button>
  );
}
