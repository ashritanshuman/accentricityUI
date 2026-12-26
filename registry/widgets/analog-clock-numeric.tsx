"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function AnalogClockNumeric({ className }: { className?: string }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const sec = now.getSeconds() * 6;
  const min = now.getMinutes() * 6 + now.getSeconds() * 0.1;
  const hr = ((now.getHours() % 12) + now.getMinutes() / 60) * 30;

  return (
    <div
      aria-label={`Numeric analog clock showing ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`}
      className={cn(
        "flex h-48 w-48 items-center justify-center rounded-3xl border border-zinc-200 bg-zinc-50 p-3 shadow-xs",
        className,
      )}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <circle cx="60" cy="60" r="55" fill="#ffffff" stroke="#e4e4e7" strokeWidth="1.5" />
        {Array.from({ length: 12 }).map((_, i) => {
          const num = i === 0 ? 12 : i;
          const angle = ((i * 30 - 90) * Math.PI) / 180;
          const x = 60 + Math.cos(angle) * 42;
          const y = 60 + Math.sin(angle) * 42 + 3.2;
          return (
            <text
              key={num}
              x={x}
              y={y}
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fill="#27272a"
            >
              {num}
            </text>
          );
        })}
        <line x1="60" y1="60" x2="60" y2="33" stroke="#18181b" strokeWidth="3" strokeLinecap="round" transform={`rotate(${hr} 60 60)`} />
        <line x1="60" y1="60" x2="60" y2="23" stroke="#18181b" strokeWidth="2" strokeLinecap="round" transform={`rotate(${min} 60 60)`} />
        <line x1="60" y1="68" x2="60" y2="19" stroke="#e11d48" strokeWidth="1.2" strokeLinecap="round" transform={`rotate(${sec} 60 60)`} />
        <circle cx="60" cy="60" r="3" fill="#e11d48" />
      </svg>
    </div>
  );
}
