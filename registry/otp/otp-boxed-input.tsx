"use client";

import React, { useEffect, useRef, useState } from "react";
import { MailCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export interface OtpBoxedInputProps {
  length?: number;
  email?: string;
  onComplete?: (code: string) => void;
  errorMessage?: string;
  disabled?: boolean;
  className?: string;
}

export function OtpBoxedInput({
  length = 6,
  email = "alex@openui.dev",
  onComplete,
  errorMessage,
  disabled = false,
  className,
}: OtpBoxedInputProps) {
  const [digits, setDigits] = useState<string[]>(() => Array(length).fill(""));
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [verified, setVerified] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft]);

  const commitDigits = (next: string[]) => {
    setDigits(next);
    const joined = next.join("");
    if (joined.length === length && next.every(Boolean)) {
      setVerified(true);
      onComplete?.(joined);
    } else {
      setVerified(false);
    }
  };

  const handleChange = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, "");
    if (!clean) {
      const next = [...digits];
      next[index] = "";
      commitDigits(next);
      return;
    }
    const chars = clean.split("");
    const next = [...digits];
    chars.forEach((ch, offset) => {
      if (index + offset < length) next[index + offset] = ch;
    });
    commitDigits(next);
    const focusIdx = Math.min(length - 1, index + chars.length);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    e.preventDefault();
    const next = Array.from({ length }, (_, i) => pasted[i] ?? "");
    commitDigits(next);
    inputRefs.current[Math.min(length - 1, pasted.length - 1)]?.focus();
  };

  return (
    <div
      className={cn(
        "w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-xs",
        className,
      )}
    >
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-800">
        <MailCheck className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-base font-semibold text-zinc-950">Check your email</h3>
      <p className="mt-1 text-xs text-zinc-500">
        Enter the {length}-digit code sent to <span className="font-medium text-zinc-800">{email}</span>
      </p>

      <div className="mt-5 flex justify-center gap-2" role="group" aria-label="One-time verification code">
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={idx === 0 ? "one-time-code" : "off"}
            maxLength={length}
            disabled={disabled}
            aria-label={`Digit ${idx + 1}`}
            value={digit}
            onChange={(e) => handleChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onPaste={handlePaste}
            className={cn(
              "h-12 w-10 rounded-xl border text-center font-mono text-lg font-semibold text-zinc-950 transition-all focus:outline-none",
              errorMessage
                ? "border-red-400 bg-red-50/40 focus:border-red-500"
                : verified
                  ? "border-emerald-500 bg-emerald-50/40"
                  : "border-zinc-200 bg-white focus:border-zinc-900",
            )}
          />
        ))}
      </div>

      {errorMessage ? (
        <p role="alert" className="mt-3 text-xs text-red-600">
          {errorMessage}
        </p>
      ) : verified ? (
        <p role="status" className="mt-3 text-xs font-medium text-emerald-700">
          Code captured: {digits.join("")}
        </p>
      ) : (
        <p className="mt-4 text-xs text-zinc-500">
          {secondsLeft > 0 ? (
            <>Resend code in <span className="font-mono">{secondsLeft}s</span></>
          ) : (
            <button
              type="button"
              onClick={() => {
                setDigits(Array(length).fill(""));
                setSecondsLeft(30);
              }}
              className="font-medium text-zinc-900 underline underline-offset-2"
            >
              Resend verification code
            </button>
          )}
        </p>
      )}
    </div>
  );
}
