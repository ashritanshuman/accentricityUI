"use client";

import React, { useState } from "react";
import { RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

export function MuseumPlacardCard({
  title = "Composition in Teal",
  year = "2026",
  notes = "Constructed exclusively from Tailwind v4 radial gradients and hairline borders.",
  className,
}: {
  title?: string;
  year?: string;
  notes?: string;
  className?: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className={cn(
        "w-64 cursor-pointer rounded-xl border border-stone-300 bg-[#faf8f5] p-5 text-left shadow-xs transition-colors hover:border-stone-400",
        className,
      )}
    >
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-stone-500">
        <span>{flipped ? "Curator Notes" : "Exhibition Label"}</span>
        <RotateCw className="h-3 w-3" />
      </div>
      {flipped ? (
        <p className="mt-3 text-xs leading-relaxed text-stone-700">{notes}</p>
      ) : (
        <div className="mt-3">
          <h3 className="font-serif-editorial text-xl text-stone-950">{title}</h3>
          <p className="mt-1 font-mono text-xs text-stone-500">{year} · Permanent Collection</p>
        </div>
      )}
    </button>
  );
}
