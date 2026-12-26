"use client";

import React, { useState } from "react";
import { Check, Copy, Globe, Mail, MessageSquare, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function ShareMenu({
  url = "https://openui.dev/components/add-to-cart",
  className,
}: {
  url?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(url);
    } catch {
      // Ignore clipboard failures in restricted test runtimes
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={cn("relative inline-flex flex-col items-center", className)}>
      <button
        type="button"
        aria-label="Share component"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
      >
        <Share2 className="h-4 w-4" />
      </button>

      {open && (
        <div className="mt-2 w-60 space-y-2 rounded-2xl border border-zinc-200 bg-white p-3 shadow-xl">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "X", icon: Globe },
              { label: "Chat", icon: MessageSquare },
              { label: "Email", icon: Mail },
            ].map((ch) => {
              const Icon = ch.icon;
              return (
                <button
                  key={ch.label}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex cursor-pointer flex-col items-center gap-1 rounded-xl border border-zinc-200 py-2 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50"
                >
                  <Icon className="h-4 w-4 text-zinc-600" />
                  {ch.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-zinc-950 text-xs font-medium text-white hover:bg-zinc-800"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied Link" : "Copy Link"}
          </button>
        </div>
      )}
    </div>
  );
}
