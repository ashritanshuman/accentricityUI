"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const ROMAN = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

export function AnalogClockRoman({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const sec = now.getSeconds() * 6;
  const min = now.getMinutes() * 6 + now.getSeconds() * 0.1;
  const hr = ((now.getHours() % 12) + now.getMinutes() / 60) * 30;
  const dark = variant === "dark";

  return (
    <div
      className={cn(
        "flex h-48 w-48 items-center justify-center rounded-3xl border p-3 shadow-xs",
        dark ? "border-zinc-800 bg-zinc-950" : "border-stone-200 bg-[#fbf8f3]",
        className,
      )}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <circle
          cx="60"
          cy="60"
          r="54"
          fill={dark ? "#09090b" : "#ffffff"}
          stroke={dark ? "#27272a" : "#e7e5e4"}
          strokeWidth="1.5"
        />
        {ROMAN.map((label, i) => {
          const angle = ((i * 30 - 90) * Math.PI) / 180;
          const x = 60 + Math.cos(angle) * 41;
          const y = 60 + Math.sin(angle) * 41 + 2.8;
          return (
            <text
              key={label}
              x={x}
              y={y}
              textAnchor="middle"
              fontSize="7"
              fontFamily="serif"
              fill={dark ? "#e4e4e7" : "#292524"}
            >
              {label}
            </text>
          );
        })}
        <line x1="60" y1="60" x2="60" y2="33" stroke={dark ? "#fafafa" : "#1c1917"} strokeWidth="2.8" strokeLinecap="round" transform={`rotate(${hr} 60 60)`} />
        <line x1="60" y1="60" x2="60" y2="23" stroke={dark ? "#d4d4d8" : "#44403c"} strokeWidth="1.8" strokeLinecap="round" transform={`rotate(${min} 60 60)`} />
        <line x1="60" y1="67" x2="60" y2="19" stroke="#d97706" strokeWidth="1.1" strokeLinecap="round" transform={`rotate(${sec} 60 60)`} />
        <circle cx="60" cy="60" r="2.8" fill="#d97706" />
      </svg>
    </div>
  );
}
