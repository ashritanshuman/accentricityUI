"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SlideToConfirmButtonProps {
  label?: string;
  confirmedLabel?: string;
  onConfirm?: () => void;
  resetMs?: number;
  disabled?: boolean;
  className?: string;
}

export function SlideToConfirmButton({
  label = "Slide to confirm",
  confirmedLabel = "Confirmed",
  onConfirm,
  resetMs = 2000,
  disabled = false,
  className,
}: SlideToConfirmButtonProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [maxTravel, setMaxTravel] = useState(180);
  const [dragging, setDragging] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const startXRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const confirmAction = () => {
    setConfirmed(true);
    setDragging(false);
    setOffset(maxTravel);
    onConfirm?.();
    timerRef.current = setTimeout(() => {
      setConfirmed(false);
      setOffset(0);
    }, resetMs);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || confirmed) return;
    const width = trackRef.current?.clientWidth ?? 240;
    setMaxTravel(Math.max(80, width - 48));
    startXRef.current = e.clientX - offset;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragging || confirmed) return;
    const next = Math.min(maxTravel, Math.max(0, e.clientX - startXRef.current));
    setOffset(next);
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (offset >= maxTravel * 0.85) {
      confirmAction();
    } else {
      setOffset(0);
    }
  };

  return (
    <div
      ref={trackRef}
      className={cn(
        "relative flex h-12 w-64 items-center overflow-hidden rounded-full border p-1 transition-colors select-none",
        confirmed
          ? "border-emerald-600 bg-emerald-600 text-white"
          : "border-zinc-200 bg-zinc-100 text-zinc-500",
        disabled && "opacity-50",
        className,
      )}
    >
      <span className="pointer-events-none w-full text-center text-xs font-medium">
        {confirmed ? confirmedLabel : label}
      </span>

      <button
        type="button"
        disabled={disabled || confirmed}
        aria-label={label}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (!disabled && !confirmed) confirmAction();
          }
        }}
        style={{ transform: `translateX(${offset}px)` }}
        className={cn(
          "absolute left-1 inline-flex h-10 w-10 cursor-grab items-center justify-center rounded-full shadow-sm active:cursor-grabbing",
          !dragging && "transition-transform duration-200 motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
          confirmed ? "bg-white text-emerald-600" : "bg-zinc-900 text-white",
        )}
      >
        {confirmed ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
      </button>
    </div>
  );
}
