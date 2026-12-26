"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

function getCardinal(deg: number): string {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(((deg % 360) / 45)) % 8];
}

export function CompassWidget({
  heading: initialHeading = 42,
  className,
}: {
  heading?: number;
  className?: string;
}) {
  const [heading, setHeading] = useState(initialHeading);

  return (
    <div
      className={cn(
        "flex w-52 flex-col items-center gap-3 rounded-3xl border border-zinc-800 bg-zinc-950 p-5 text-white shadow-lg",
        className,
      )}
    >
      <div className="relative flex h-36 w-36 items-center justify-center">
        <svg viewBox="0 0 120 120" className="h-full w-full">
          <circle cx="60" cy="60" r="54" fill="none" stroke="#27272a" strokeWidth="1.5" />
          <text x="60" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#f43f5e">N</text>
          <text x="106" y="63" textAnchor="middle" fontSize="8" fill="#a1a1aa">E</text>
          <text x="60" y="111" textAnchor="middle" fontSize="8" fill="#a1a1aa">S</text>
          <text x="14" y="63" textAnchor="middle" fontSize="8" fill="#a1a1aa">W</text>
          <g transform={`rotate(${heading} 60 60)`}>
            <polygon points="60,22 65,60 55,60" fill="#f43f5e" />
            <polygon points="60,98 65,60 55,60" fill="#52525b" />
          </g>
          <circle cx="60" cy="60" r="3.5" fill="#ffffff" />
        </svg>
      </div>
      <div className="text-center">
        <p className="font-mono text-lg font-semibold">
          {heading}° {getCardinal(heading)}
        </p>
        <input
          type="range"
          min={0}
          max={359}
          value={heading}
          aria-label="Adjust compass heading"
          onChange={(e) => setHeading(Number(e.target.value))}
          className="mt-1.5 h-1 w-32 accent-rose-500"
        />
      </div>
    </div>
  );
}
