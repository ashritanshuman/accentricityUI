"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ContactFormProps {
  title?: string;
  submitLabel?: string;
  accentColor?: string;
  className?: string;
}

export function ContactForm({
  title = "Send us a message",
  submitLabel = "Send message",
  accentColor,
  className,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!name.trim() || !email.includes("@") || message.trim().length < 10) {
      setError("Please enter your name, a valid email, and a message of at least 10 characters.");
      return;
    }
    setError("");
    setStatus("submitting");
    setTimeout(() => setStatus("sent"), 700);
  };

  if (status === "sent") {
    return (
      <div className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 text-center", className)}>
        <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
        <h3 className="mt-3 text-base font-semibold text-zinc-950">Message received</h3>
        <p className="mt-1 text-xs text-zinc-500">Thanks, {name}. We will reply to {email} shortly.</p>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setMessage("");
            setStatus("idle");
          }}
          className="mt-4 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("w-full max-w-md space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs", className)}
    >
      <h3 className="text-lg font-semibold text-zinc-950">{title}</h3>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
      />
      <div className="space-y-1">
        <label className="block text-xs font-medium text-zinc-700">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="h-10 w-full rounded-xl border border-zinc-200 px-3 text-sm focus:border-zinc-900 focus:outline-none"
        />
      </div>
      <div className="space-y-1">
        <label className="block text-xs font-medium text-zinc-700">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="h-10 w-full rounded-xl border border-zinc-200 px-3 text-sm focus:border-zinc-900 focus:outline-none"
        />
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-xs">
          <label className="font-medium text-zinc-700">Message</label>
          <span className="font-mono text-zinc-400">{message.length}/400</span>
        </div>
        <textarea
          rows={3}
          maxLength={400}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your project..."
          className="w-full rounded-xl border border-zinc-200 p-3 text-sm focus:border-zinc-900 focus:outline-none"
        />
      </div>
      {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={status === "submitting"}
        style={accentColor ? { backgroundColor: accentColor } : undefined}
        className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-zinc-950 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
      >
        {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitLabel}
      </button>
    </form>
  );
}
