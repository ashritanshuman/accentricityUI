"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function AnalogClockMinimal({ className }: { className?: string }) {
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
      aria-label={`Analog clock showing ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`}
      className={cn(
        "flex h-44 w-44 items-center justify-center rounded-3xl border border-zinc-200 bg-white p-4 shadow-xs",
        className,
      )}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <circle cx="60" cy="60" r="54" fill="none" stroke="#e4e4e7" strokeWidth="1.5" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1="60"
            y1="10"
            x2="60"
            y2={i % 3 === 0 ? "17" : "14"}
            stroke={i % 3 === 0 ? "#18181b" : "#a1a1aa"}
            strokeWidth={i % 3 === 0 ? "2" : "1.2"}
            strokeLinecap="round"
            transform={`rotate(${i * 30} 60 60)`}
          />
        ))}
        <line x1="60" y1="60" x2="60" y2="31" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" transform={`rotate(${hr} 60 60)`} />
        <line x1="60" y1="60" x2="60" y2="20" stroke="#3f3f46" strokeWidth="2" strokeLinecap="round" transform={`rotate(${min} 60 60)`} />
        <line x1="60" y1="66" x2="60" y2="18" stroke="#0f766e" strokeWidth="1.2" strokeLinecap="round" transform={`rotate(${sec} 60 60)`} />
        <circle cx="60" cy="60" r="3" fill="#18181b" />
      </svg>
    </div>
  );
}
