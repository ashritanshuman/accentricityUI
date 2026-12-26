"use client";

import React, { useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";

const EQ_HEIGHTS = [32, 68, 92, 54, 80, 44, 72];

export function VoiceAssistantWidget({ className }: { className?: string }) {
  const [listening, setListening] = useState(false);

  return (
    <div
      className={cn(
        "flex w-64 flex-col items-center gap-4 rounded-3xl border border-zinc-800 bg-zinc-950 p-5 text-white shadow-lg",
        className,
      )}
    >
      <div className="flex h-12 items-center gap-1.5">
        {EQ_HEIGHTS.map((h, i) => (
          <span
            key={i}
            style={{
              height: listening ? `${h}%` : "22%",
              animationDelay: `${i * 80}ms`,
            }}
            className={cn(
              "w-1.5 rounded-full bg-teal-400 transition-all duration-300 motion-reduce:transition-none",
              listening && "animate-[equalizer-bar_0.8s_ease-in-out_infinite]",
            )}
          />
        ))}
      </div>
      <button
        type="button"
        aria-pressed={listening}
        onClick={() => setListening((v) => !v)}
        className={cn(
          "inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl text-xs font-semibold transition-colors",
          listening ? "bg-rose-500 text-white" : "bg-white text-zinc-950 hover:bg-zinc-200",
        )}
      >
        {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
        {listening ? "Stop listening" : "Start voice prompt"}
      </button>
    </div>
  );
}
