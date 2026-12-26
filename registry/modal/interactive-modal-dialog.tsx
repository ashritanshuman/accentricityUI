"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Gift, LifeBuoy, Mail, ShieldAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InteractiveModalDialogProps {
  variant?: "support-popup" | "subscribe-card" | "gift-claim" | "confirm-action";
  label?: string;
  className?: string;
}

export function InteractiveModalDialog({
  variant = "support-popup",
  label,
  className,
}: InteractiveModalDialogProps) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <button
        type="button"
        onClick={() => {
          setSubmitted(false);
          setOpen(true);
        }}
        className="inline-flex h-10 items-center gap-2 rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800"
      >
        {variant === "gift-claim" && <Gift className="h-3.5 w-3.5 text-amber-300" />}
        {variant === "confirm-action" && <ShieldAlert className="h-3.5 w-3.5 text-rose-400" />}
        {variant === "subscribe-card" && <Mail className="h-3.5 w-3.5 text-teal-300" />}
        {variant === "support-popup" && <LifeBuoy className="h-3.5 w-3.5 text-sky-300" />}
        <span>{label || "Open Modal Dialog"}</span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Modal dialog"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-zinc-950">
                    {variant === "confirm-action"
                      ? "Archive Production Workspace?"
                      : variant === "gift-claim"
                        ? "Unlock Open-Source UI Pack"
                        : variant === "subscribe-card"
                          ? "Weekly UI Craft Dispatch"
                          : "Need Implementation Help?"}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-600">
                    {variant === "confirm-action"
                      ? "All member API keys remain reversible for 30 days inside workspace recovery."
                      : "Press Escape or click outside to dismiss this accessible dialog."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {submitted ? (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-medium text-emerald-900">
                  Confirmed! Your dialog action completed cleanly.
                </div>
              ) : (
                <form
                  className="mt-5 space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  {(variant === "subscribe-card" || variant === "gift-claim" || variant === "support-popup") && (
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      aria-label="Email address"
                      className="h-10 w-full rounded-xl border border-zinc-200 px-3 text-sm text-zinc-900 focus:border-zinc-400 focus:outline-none"
                    />
                  )}
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className={cn(
                        "rounded-xl px-4 py-2 text-xs font-semibold text-white",
                        variant === "confirm-action"
                          ? "bg-rose-600 hover:bg-rose-700"
                          : "bg-zinc-950 hover:bg-zinc-800",
                      )}
                    >
                      {variant === "confirm-action" ? "Confirm Archive" : "Continue"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
