"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface OtpUnderlineInputProps {
  length?: number;
  title?: string;
  onComplete?: (code: string) => void;
  errorMessage?: string;
  disabled?: boolean;
  className?: string;
}

export function OtpUnderlineInput({
  length = 6,
  title = "Verify your identity",
  onComplete,
  errorMessage,
  disabled = false,
  className,
}: OtpUnderlineInputProps) {
  const [digits, setDigits] = useState<string[]>(() => Array(length).fill(""));
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  const update = (next: string[]) => {
    setDigits(next);
    if (next.every(Boolean)) onComplete?.(next.join(""));
  };

  const onChange = (idx: number, raw: string) => {
    const clean = raw.replace(/\D/g, "");
    const next = [...digits];
    if (!clean) {
      next[idx] = "";
      update(next);
      return;
    }
    clean.split("").forEach((ch, offset) => {
      if (idx + offset < length) next[idx + offset] = ch;
    });
    update(next);
    refs.current[Math.min(length - 1, idx + clean.length)]?.focus();
  };

  return (
    <div className={cn("w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6", className)}>
      <h3 className="font-serif-editorial text-2xl text-zinc-950">{title}</h3>
      <p className="mt-1 text-xs text-zinc-500">Paste or type the {length}-digit passkey.</p>

      <div className="mt-6 flex items-center gap-3" role="group" aria-label="Underline verification code">
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={idx === 0 ? "one-time-code" : "off"}
            maxLength={length}
            disabled={disabled}
            aria-label={`Code digit ${idx + 1}`}
            value={digit}
            onChange={(e) => onChange(idx, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !digits[idx] && idx > 0) {
                refs.current[idx - 1]?.focus();
              }
            }}
            className={cn(
              "h-11 w-9 border-b-2 bg-transparent text-center font-mono text-xl font-medium text-zinc-950 transition-colors focus:outline-none",
              errorMessage ? "border-red-500" : "border-zinc-200 focus:border-zinc-950",
            )}
          />
        ))}
      </div>
      {errorMessage && <p className="mt-3 text-xs text-red-600">{errorMessage}</p>}
    </div>
  );
}
