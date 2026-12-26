"use client";

import React from "react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { name: "Single-Origin Espresso", note: "Ethiopia · washed", price: "$4.00" },
  { name: "Oat Cortado", note: "Double shot · velvety microfoam", price: "$4.75" },
  { name: "Hojicha Latte", note: "Roasted green tea · Kyoto", price: "$5.50" },
];

export function CafeMenuBoard({ className }: { className?: string }) {
  return (
    <div className={cn("w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-zinc-100 shadow-xl", className)}>
      <div className="border-b border-zinc-800 pb-3 text-center">
        <p className="font-mono text-[10px] tracking-widest text-amber-400">DAILY ROAST</p>
        <h3 className="mt-1 font-serif-editorial text-2xl">Bench Espresso Bar</h3>
      </div>
      <ul className="mt-4 space-y-3">
        {ITEMS.map((item) => (
          <li key={item.name} className="flex items-start justify-between gap-4 text-xs">
            <div>
              <p className="font-semibold text-white">{item.name}</p>
              <p className="text-[11px] text-zinc-400">{item.note}</p>
            </div>
            <span className="font-mono font-semibold text-amber-400">{item.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
