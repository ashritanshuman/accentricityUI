"use client";

import React from "react";
import { Tag } from "lucide-react";
import { cn } from "@/lib/utils";

export function RetailPriceTag({
  title = "Merino Studio Overshirt",
  sku = "SKU-4402",
  originalPrice = "$160",
  salePrice = "$118",
  discount = "26% OFF",
  className,
}: {
  title?: string;
  sku?: string;
  originalPrice?: string;
  salePrice?: string;
  discount?: string;
  className?: string;
}) {
  return (
    <div className={cn("w-60 rounded-2xl border border-zinc-200 bg-[#fcfbf8] p-5 shadow-sm", className)}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-rose-700">
          <Tag className="h-3 w-3" /> {discount}
        </span>
        <span className="h-3 w-3 rounded-full border border-zinc-300 bg-white" />
      </div>
      <p className="mt-4 text-sm font-semibold text-zinc-950">{title}</p>
      <p className="font-mono text-[10px] text-zinc-400">{sku}</p>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-mono text-2xl font-bold text-zinc-950">{salePrice}</span>
        <span className="font-mono text-xs text-zinc-400 line-through">{originalPrice}</span>
      </div>
      <div aria-hidden="true" className="mt-4 flex h-6 items-stretch gap-0.5 opacity-80">
        {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 2, 3, 1].map((w, i) => (
          <span key={i} style={{ flexGrow: w }} className="bg-zinc-900" />
        ))}
      </div>
    </div>
  );
}
