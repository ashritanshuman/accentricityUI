"use client";

import React, { useState } from "react";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ForgotPasswordFormProps {
  title?: string;
  submitLabel?: string;
  accentColor?: string;
  className?: string;
}

export function ForgotPasswordForm({
  title = "Reset password",
  submitLabel = "Send reset link",
  accentColor,
  className,
}: ForgotPasswordFormProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setStatus("loading");
    setTimeout(() => setStatus("sent"), 650);
  };

  return (
    <div className={cn("w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs", className)}>
      {status === "sent" ? (
        <div className="space-y-3 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
          <h3 className="text-base font-semibold text-zinc-950">Check your inbox</h3>
          <p className="text-xs text-zinc-500">
            If an account exists for <span className="font-medium text-zinc-800">{email}</span>, a
            reset link is on its way.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to reset form
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-zinc-950">{title}</h3>
            <p className="mt-1 text-xs text-zinc-500">
              We&apos;ll email you a secure link to choose a new password.
            </p>
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-medium text-zinc-700">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="h-10 w-full rounded-xl border border-zinc-200 px-3 text-sm focus:border-zinc-900 focus:outline-none"
            />
          </div>
          {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={status === "loading"}
            style={accentColor ? { backgroundColor: accentColor } : undefined}
            className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-zinc-950 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
          >
            {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitLabel}
          </button>
        </form>
      )}
    </div>
  );
}
