"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const GREETINGS = ["hello", "bonjour", "hola", "ciao", "olá", "こんにちは"];

export function AppleHelloLoader({
  greetings = GREETINGS,
  intervalMs = 1300,
  className,
}: {
  greetings?: string[];
  intervalMs?: number;
  className?: string;
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIdx((i) => (i + 1) % greetings.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [greetings.length, intervalMs]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("flex h-24 items-center justify-center px-6", className)}
    >
      <span className="font-serif-editorial text-4xl tracking-tight text-zinc-950 transition-opacity duration-300 motion-reduce:transition-none">
        {greetings[idx]}
      </span>
    </div>
  );
}
