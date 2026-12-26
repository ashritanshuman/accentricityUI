"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function JournalWritingCard({
  title = "Morning pages",
  dateLabel = "Sunday, Dec 20",
  className,
}: {
  title?: string;
  dateLabel?: string;
  className?: string;
}) {
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  useEffect(() => {
    if (!text) return;
    setSaving(true);
    const id = setTimeout(() => setSaving(false), 450);
    return () => clearTimeout(id);
  }, [text]);

  return (
    <div className={cn("w-full max-w-md rounded-2xl border border-stone-200 bg-[#fcfaf5] p-6 shadow-xs", className)}>
      <div className="flex items-baseline justify-between border-b border-stone-200 pb-3">
        <h3 className="font-serif-editorial text-2xl text-stone-950">{title}</h3>
        <span className="text-xs text-stone-500">{dateLabel}</span>
      </div>
      <textarea
        rows={4}
        aria-label="Journal entry"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write freely. No edits, no judgment…"
        className="mt-4 w-full resize-none bg-transparent text-sm leading-relaxed text-stone-800 placeholder:text-stone-400 focus:outline-none"
      />
      <div className="mt-3 flex items-center justify-between border-t border-stone-200/70 pt-3 text-xs text-stone-500">
        <span className="font-mono">{words} {words === 1 ? "word" : "words"}</span>
        <span role="status" className="font-mono text-[11px] text-emerald-700">
          {saving ? "Saving..." : "Saved"}
        </span>
      </div>
    </div>
  );
}
