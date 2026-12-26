"use client";

import React, { useState } from "react";
import { CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LoginFormProps {
  title?: string;
  submitLabel?: string;
  accentColor?: string;
  className?: string;
}

export function LoginForm({
  title = "Sign in",
  submitLabel = "Sign in",
  accentColor,
  className,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 6) {
      setError("Enter a valid email and a password of at least 6 characters.");
      return;
    }
    setError("");
    setStatus("loading");
    setTimeout(() => setStatus("done"), 650);
  };

  if (status === "done") {
    return (
      <div className={cn("w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6 text-center", className)}>
        <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
        <h3 className="mt-3 text-base font-semibold text-zinc-950">Signed in</h3>
        <p className="mt-1 text-xs text-zinc-500">Welcome back, {email}.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
        >
          Reset demo
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("w-full max-w-sm space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs", className)}
    >
      <div>
        <h3 className="text-lg font-semibold text-zinc-950">{title}</h3>
        <p className="mt-0.5 text-xs text-zinc-500">Access your Open UI Library workspace.</p>
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-medium text-zinc-700">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@domain.com"
          className="h-10 w-full rounded-xl border border-zinc-200 px-3 text-sm focus:border-zinc-900 focus:outline-none"
        />
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-medium text-zinc-700">Password</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="h-10 w-full rounded-xl border border-zinc-200 pl-3 pr-10 text-sm focus:border-zinc-900 focus:outline-none"
          />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <label className="flex items-center gap-2 text-xs text-zinc-600">
        <input
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
          className="rounded border-zinc-300"
        />
        Remember me for 30 days
      </label>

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
  );
}
