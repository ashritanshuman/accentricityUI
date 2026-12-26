"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SplitAuthCardProps {
  variant?: "split-light" | "dark-glass" | "magic-oauth";
  accentColor?: string;
  className?: string;
}

export function SplitAuthCard({
  variant = "split-light",
  accentColor = "#0f766e",
  className,
}: SplitAuthCardProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [showPwd, setShowPwd] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const dark = variant === "dark-glass";

  return (
    <div
      className={cn(
        "w-full max-w-md rounded-3xl border p-6 shadow-md sm:p-8",
        dark ? "border-white/15 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-950",
        className,
      )}
    >
      <div className="space-y-1 text-center">
        <h3 className="text-xl font-semibold tracking-tight">
          {mode === "signin" ? "Welcome back" : "Create your workspace"}
        </h3>
        <p className={cn("text-xs", dark ? "text-zinc-400" : "text-zinc-500")}>
          {mode === "signin" ? "Sign in to access saved components" : "Free MIT workspace without credit cards"}
        </p>
      </div>

      {submitted ? (
        <div className="mt-6 space-y-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center text-xs font-medium text-emerald-600">
          <p>Authenticated preview session for {email || "developer@openui.dev"}</p>
          <button type="button" onClick={() => setSubmitted(false)} className="underline">
            Reset form
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="mt-6 space-y-3.5"
        >
          <label className="block space-y-1 text-xs">
            <span className="font-medium">Email</span>
            <div className={cn("flex h-10 items-center gap-2 rounded-xl border px-3", dark ? "border-white/15 bg-white/5" : "border-zinc-200")}>
              <Mail className="h-3.5 w-3.5 text-zinc-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@studio.dev"
                className="min-w-0 flex-1 bg-transparent text-xs focus:outline-none"
              />
            </div>
          </label>

          {variant !== "magic-oauth" && (
            <label className="block space-y-1 text-xs">
              <span className="font-medium">Password</span>
              <div className={cn("flex h-10 items-center gap-2 rounded-xl border px-3", dark ? "border-white/15 bg-white/5" : "border-zinc-200")}>
                <Lock className="h-3.5 w-3.5 text-zinc-400" />
                <input
                  type={showPwd ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="min-w-0 flex-1 bg-transparent text-xs focus:outline-none"
                />
                <button type="button" onClick={() => setShowPwd((s) => !s)} aria-label={showPwd ? "Hide password" : "Show password"}>
                  {showPwd ? <EyeOff className="h-3.5 w-3.5 text-zinc-400" /> : <Eye className="h-3.5 w-3.5 text-zinc-400" />}
                </button>
              </div>
            </label>
          )}

          <button
            type="submit"
            style={!dark ? { backgroundColor: accentColor } : undefined}
            className={cn(
              "h-10 w-full rounded-xl text-xs font-semibold transition-opacity hover:opacity-90",
              dark ? "bg-white text-zinc-950" : "text-white",
            )}
          >
            {mode === "signin" ? "Sign In" : "Create Account"}
          </button>

          <p className="text-center text-xs text-zinc-500">
            {mode === "signin" ? "New here? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => setMode((m) => (m === "signin" ? "signup" : "signin"))}
              className={cn("font-semibold underline", dark ? "text-white" : "text-zinc-950")}
            >
              {mode === "signin" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </form>
      )}
    </div>
  );
}
