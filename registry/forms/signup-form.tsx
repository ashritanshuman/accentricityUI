"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SignupFormProps {
  title?: string;
  submitLabel?: string;
  accentColor?: string;
  className?: string;
}

export function SignupForm({
  title = "Create account",
  submitLabel = "Create account",
  accentColor,
  className,
}: SignupFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const strength = password.length >= 10 ? "Strong" : password.length >= 6 ? "Fair" : password.length > 0 ? "Weak" : "";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      setError("Enter your name and a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (!accepted) {
      setError("Please accept the terms to continue.");
      return;
    }
    setError("");
    setStatus("loading");
    setTimeout(() => setStatus("done"), 700);
  };

  if (status === "done") {
    return (
      <div className={cn("w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6 text-center", className)}>
        <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
        <h3 className="mt-3 text-base font-semibold text-zinc-950">Account created</h3>
        <p className="mt-1 text-xs text-zinc-500">Welcome aboard, {name}.</p>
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
      onSubmit={submit}
      className={cn("w-full max-w-sm space-y-3.5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs", className)}
    >
      <h3 className="text-lg font-semibold text-zinc-950">{title}</h3>
      <div className="space-y-1">
        <label className="block text-xs font-medium text-zinc-700">Full name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Grace Hopper"
          className="h-9 w-full rounded-xl border border-zinc-200 px-3 text-sm focus:border-zinc-900 focus:outline-none"
        />
      </div>
      <div className="space-y-1">
        <label className="block text-xs font-medium text-zinc-700">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="grace@compiler.org"
          className="h-9 w-full rounded-xl border border-zinc-200 px-3 text-sm focus:border-zinc-900 focus:outline-none"
        />
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-xs">
          <label className="font-medium text-zinc-700">Password</label>
          {strength && <span className="font-mono text-[11px] text-zinc-500">{strength}</span>}
        </div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 8 characters"
          className="h-9 w-full rounded-xl border border-zinc-200 px-3 text-sm focus:border-zinc-900 focus:outline-none"
        />
      </div>
      <div className="space-y-1">
        <label className="block text-xs font-medium text-zinc-700">Confirm password</label>
        <input
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Repeat password"
          className="h-9 w-full rounded-xl border border-zinc-200 px-3 text-sm focus:border-zinc-900 focus:outline-none"
        />
      </div>
      <label className="flex items-center gap-2 text-xs text-zinc-600">
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="rounded border-zinc-300"
        />
        I agree to the MIT Terms &amp; Privacy Policy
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
