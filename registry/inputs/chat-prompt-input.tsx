"use client";

import React, { useState } from "react";
import { Paperclip, Send, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ChatPromptInputProps {
  variant?: "ai-chat-box" | "minimal-prefix" | "quick-upload";
  placeholder?: string;
  accentColor?: string;
  className?: string;
}

export function ChatPromptInput({
  variant = "ai-chat-box",
  placeholder = "Ask anything or describe a component to scaffold...",
  accentColor = "#0f766e",
  className,
}: ChatPromptInputProps) {
  const [text, setText] = useState("");
  const [model, setModel] = useState("Fast · 4o-mini");
  const [messages, setMessages] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setMessages((prev) => [...prev.slice(-2), text.trim()]);
    setText("");
  };

  return (
    <div className={cn("w-full max-w-lg space-y-2.5", className)}>
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-xs focus-within:border-zinc-400"
      >
        <textarea
          rows={variant === "minimal-prefix" ? 1 : 2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          aria-label="Prompt input"
          className="w-full resize-none bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
        />
        <div className="mt-2 flex items-center justify-between border-t border-zinc-100 pt-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-700">
              <Sparkles className="h-3 w-3 text-teal-600" />
              <select
                aria-label="Select model"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="bg-transparent focus:outline-none"
              >
                <option>Fast · 4o-mini</option>
                <option>Reasoning · Pro</option>
              </select>
            </span>
            {variant === "quick-upload" && (
              <span className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2 py-1 text-[11px] text-zinc-600">
                <Paperclip className="h-3 w-3" /> Attach spec
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={!text.trim()}
            style={text.trim() ? { backgroundColor: accentColor } : undefined}
            aria-label="Send prompt"
            className="inline-flex h-8 items-center gap-1.5 rounded-xl bg-zinc-900 px-3 text-xs font-semibold text-white transition-opacity disabled:opacity-40"
          >
            <span>Send</span>
            <Send className="h-3 w-3" />
          </button>
        </div>
      </form>

      {messages.length > 0 && (
        <div className="space-y-1">
          {messages.map((m, idx) => (
            <div key={idx} className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-800">
              Prompt sent ({model}): <span className="font-medium">{m}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
