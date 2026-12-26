"use client";

import React, { useState } from "react";
import { Hash, Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface Msg {
  id: string;
  author: string;
  initials: string;
  color: string;
  time: string;
  text: string;
}

const INITIAL_MSGS: Msg[] = [
  { id: "1", author: "Elena", initials: "EL", color: "bg-indigo-500", time: "12:14", text: "Just shipped the new Tailwind v4 token table." },
  { id: "2", author: "Kai", initials: "KA", color: "bg-emerald-500", time: "12:16", text: "Looks super clean! Checked 360px mobile too?" },
];

export function DiscordChatCard({ channel = "design-systems", className }: { channel?: string; className?: string }) {
  const [msgs, setMsgs] = useState(INITIAL_MSGS);
  const [draft, setDraft] = useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setMsgs((prev) => [
      ...prev,
      { id: String(Date.now()), author: "You", initials: "YO", color: "bg-teal-500", time: "now", text: draft.trim() },
    ]);
    setDraft("");
  };

  return (
    <div className={cn("w-full max-w-md overflow-hidden rounded-2xl border border-zinc-800 bg-[#1e1f22] text-zinc-100 shadow-lg", className)}>
      <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3 text-xs font-semibold">
        <Hash className="h-4 w-4 text-zinc-400" />
        <span>{channel}</span>
      </div>
      <div className="max-h-56 space-y-3 overflow-y-auto p-4">
        {msgs.map((m) => (
          <div key={m.id} className="flex items-start gap-3">
            <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-white", m.color)}>
              {m.initials}
            </span>
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-semibold text-white">{m.author}</span>
                <span className="text-[10px] text-zinc-400">{m.time}</span>
              </div>
              <p className="mt-0.5 text-xs text-zinc-300">{m.text}</p>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={send} className="flex items-center gap-2 border-t border-zinc-800 bg-[#2b2d31] px-3 py-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={`Message #${channel}`}
          aria-label={`Message #${channel}`}
          className="h-8 flex-1 bg-transparent text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
        />
        <button type="submit" aria-label="Send message" className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-700 hover:text-white">
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
