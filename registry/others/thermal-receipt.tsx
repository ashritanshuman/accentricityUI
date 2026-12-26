"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function ThermalReceipt({ className }: { className?: string }) {
  return (
    <div className={cn("w-64 border-y-2 border-dashed border-zinc-300 bg-[#fcfcf9] p-5 font-mono text-xs text-zinc-800 shadow-sm", className)}>
      <div className="border-b border-dashed border-zinc-300 pb-3 text-center">
        <p className="text-sm font-bold tracking-wider text-zinc-950">OPEN UI COFFEE</p>
        <p className="text-[10px] text-zinc-500">ORDER #207 · DEC 20</p>
      </div>
      <div className="space-y-1.5 py-3">
        <div className="flex justify-between"><span>Matcha Oat Latte</span><span>$5.50</span></div>
        <div className="flex justify-between"><span>Cardamom Bun</span><span>$4.25</span></div>
        <div className="flex justify-between text-zinc-500"><span>Tax</span><span>$0.78</span></div>
      </div>
      <div className="flex justify-between border-t border-dashed border-zinc-300 pt-3 text-sm font-bold text-zinc-950">
        <span>TOTAL</span>
        <span>$10.53</span>
      </div>
    </div>
  );
}
