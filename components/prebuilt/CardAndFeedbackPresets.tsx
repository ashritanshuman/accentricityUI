"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Bell,
  Bookmark,
  CheckCircle2,
  Cookie,
  CreditCard,
  GraduationCap,
  Heart,
  Home,
  Music,
  Play,
  Receipt,
  Repeat2,
  RotateCcw,
  Share,
  ShoppingBag,
  Sparkles,
  Star,
  Tag,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { PrebuiltControlProps } from "./ButtonAndInputPresets";

const ACCENT_CYCLE = ["#4f46e5", "#0f766e", "#2563eb", "#db2777", "#d97706", "#059669"];

export function PrebuiltCardPreset({
  title,
  styleKey,
  index,
  accentColor,
  className,
}: PrebuiltControlProps) {
  const accent = accentColor || ACCENT_CYCLE[index % ACCENT_CYCLE.length];
  const [liked, setLiked] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [bagCount, setBagCount] = useState(0);

  if (styleKey.includes("flip")) {
    return (
      <div className={cn("w-full max-w-xs", className)}>
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="w-full rounded-2xl border border-zinc-200 bg-white p-5 text-left shadow-sm transition-all duration-300 hover:shadow-md"
        >
          {!flipped ? (
            <div className="space-y-3">
              <span style={{ backgroundColor: accent }} className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase text-white">
                Front View
              </span>
              <h3 className="text-base font-semibold text-zinc-950">{title}</h3>
              <p className="text-xs text-zinc-600">Click card to flip and inspect technical specs.</p>
            </div>
          ) : (
            <div className="space-y-3 rounded-xl bg-zinc-950 p-4 text-white">
              <span className="font-mono text-[10px] text-teal-400">SPECIFICATION BACK</span>
              <p className="text-xs leading-relaxed text-zinc-300">
                Built with pure React state + optical border radii and keyboard focus support.
              </p>
              <span className="inline-block text-[11px] font-semibold underline">Flip back</span>
            </div>
          )}
        </button>
      </div>
    );
  }

  if (styleKey.includes("tilt")) {
    return (
      <div
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
          const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
          setTilt({ x: rx, y: ry });
        }}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{ transform: `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        className={cn("w-full max-w-xs rounded-2xl border border-zinc-200 bg-gradient-to-br from-white to-zinc-50 p-5 shadow-md transition-transform duration-150", className)}
      >
        <Sparkles className="h-5 w-5" style={{ color: accent }} />
        <h3 className="mt-3 text-base font-semibold text-zinc-950">Interactive 3D Tilt Card</h3>
        <p className="mt-1.5 text-xs text-zinc-600">Move cursor across the surface for dynamic perspective response.</p>
      </div>
    );
  }

  if (styleKey.includes("payment")) {
    return (
      <div className={cn("w-full max-w-xs rounded-2xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-indigo-950 p-5 text-white shadow-lg", className)}>
        <div className="flex items-center justify-between">
          <CreditCard className="h-5 w-5 text-teal-300" />
          <span className="font-mono text-[11px] text-zinc-400">VIRTUAL DEBIT</span>
        </div>
        <p className="mt-6 font-mono text-base tracking-widest">4921  ••••  ••••  8842</p>
        <div className="mt-4 flex items-center justify-between text-xs text-zinc-300">
          <span>OPEN UI LABS</span>
          <span className="font-mono">09/29</span>
        </div>
      </div>
    );
  }

  if (styleKey.includes("music")) {
    return (
      <div className={cn("flex w-full max-w-xs items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs", className)}>
        <div className="flex items-center gap-3 min-w-0">
          <div style={{ backgroundColor: accent }} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white">
            <Music className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-zinc-950">Midnight Resonance</p>
            <p className="truncate text-xs text-zinc-500">Ambient Works · 03:42</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause track" : "Play track"}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-white hover:bg-zinc-800"
        >
          <Play className={cn("h-3.5 w-3.5", playing && "fill-current text-emerald-400")} />
        </button>
      </div>
    );
  }

  if (styleKey.includes("real-estate")) {
    return (
      <div className={cn("w-full max-w-xs overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs", className)}>
        <div className="flex h-32 items-center justify-between bg-gradient-to-br from-teal-50 to-zinc-100 p-4">
          <Home className="h-8 w-8 text-teal-700" />
          <span className="rounded-full bg-white px-2.5 py-1 font-mono text-xs font-semibold text-zinc-950">$890,000</span>
        </div>
        <div className="space-y-2 p-4">
          <h3 className="text-sm font-semibold text-zinc-950">Cedar Courtyard Residence</h3>
          <p className="text-xs text-zinc-500">3 Beds · 2.5 Baths · 2,180 sqft</p>
          <button
            type="button"
            onClick={() => setLiked((l) => !l)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700"
          >
            <Heart className={cn("h-3.5 w-3.5", liked && "fill-rose-500 text-rose-500")} />
            {liked ? "Saved Listing" : "Save Property"}
          </button>
        </div>
      </div>
    );
  }

  if (styleKey.includes("course")) {
    return (
      <div className={cn("w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs", className)}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
            <GraduationCap className="h-3.5 w-3.5" /> 14 Modules
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-amber-600">
            <Star className="h-3.5 w-3.5 fill-amber-400" /> 4.9
          </span>
        </div>
        <h3 className="mt-3 text-base font-semibold text-zinc-950">Design Systems Engineering</h3>
        <p className="mt-1 text-xs text-zinc-600">Master accessible primitives, CSS tokens, and Playwright tests.</p>
        <button
          type="button"
          onClick={() => setBagCount((b) => b + 1)}
          style={{ backgroundColor: accent }}
          className="mt-4 h-9 w-full rounded-xl text-xs font-semibold text-white"
        >
          {bagCount ? "Enrolled in Cohort" : "Enroll Free"}
        </button>
      </div>
    );
  }

  if (styleKey.includes("receipt")) {
    return (
      <div className={cn("w-full max-w-xs rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-5 font-mono text-xs text-zinc-800", className)}>
        <div className="flex items-center justify-between border-b border-dashed border-zinc-300 pb-3">
          <span className="inline-flex items-center gap-1.5 font-semibold"><Receipt className="h-4 w-4" /> RECEIPT</span>
          <span>#4092</span>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="flex justify-between"><span>UI Components Pack</span><span>$0.00</span></div>
          <div className="flex justify-between"><span>MIT License</span><span>$0.00</span></div>
          <div className="flex justify-between border-t border-dashed border-zinc-300 pt-2 font-semibold text-zinc-950">
            <span>TOTAL</span><span>$0.00</span>
          </div>
        </div>
      </div>
    );
  }

  if (styleKey.includes("gradient-border") || styleKey.includes("glowing")) {
    return (
      <div className={cn("w-full max-w-xs rounded-2xl bg-gradient-to-br from-indigo-500 via-teal-400 to-amber-400 p-[1.5px] shadow-md", className)}>
        <div className="rounded-[15px] bg-white p-5">
          <h3 className="text-sm font-semibold text-zinc-950">{title}</h3>
          <p className="mt-1.5 text-xs text-zinc-600">Layered gradient border halo crafted cleanly with pure CSS wrapper padding.</p>
          <button type="button" onClick={() => setBagCount((b) => b + 1)} className="mt-3 text-xs font-semibold text-indigo-700 hover:underline">
            {bagCount ? `Actioned (${bagCount})` : "Explore Details ->"}
          </button>
        </div>
      </div>
    );
  }

  if (styleKey.includes("product")) {
    return (
      <div className={cn("w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs", className)}>
        <div className="flex h-28 items-center justify-between rounded-xl bg-zinc-100 p-3">
          {styleKey.includes("discount") && (
            <span className="rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-semibold text-white">-25% OFF</span>
          )}
          <ShoppingBag className="mx-auto h-7 w-7 text-zinc-500" />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-zinc-950">{title}</h3>
            <p className="text-xs text-zinc-500">$129.00</p>
          </div>
          <button
            type="button"
            onClick={() => setBagCount((c) => c + 1)}
            style={{ backgroundColor: accent }}
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
          >
            Add ({bagCount})
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-md", className)}>
      <div className="flex items-center justify-between">
        <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-700">CARD</span>
        <button type="button" onClick={() => setLiked((l) => !l)} aria-label="Bookmark">
          <Bookmark className={cn("h-4 w-4 text-zinc-400", liked && "fill-zinc-900 text-zinc-900")} />
        </button>
      </div>
      <h3 className="mt-3 text-base font-semibold text-zinc-950">{title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
        Reusable elevated card surface ready for SaaS, profiles, or editorial highlights.
      </p>
      {styleKey.includes("button") && (
        <button type="button" style={{ backgroundColor: accent }} className="mt-4 h-8 rounded-lg px-3 text-xs font-semibold text-white">
          Open Card
        </button>
      )}
    </div>
  );
}

export function PrebuiltFeedbackControl({
  title,
  category,
  styleKey,
  index,
  accentColor,
  className,
}: PrebuiltControlProps) {
  const accent = accentColor || ACCENT_CYCLE[index % ACCENT_CYCLE.length];
  const [dismissed, setDismissed] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [voted, setVoted] = useState<number | null>(null);
  const [progress, setProgress] = useState(65);

  if (category === "alert") {
    const isErr = styleKey.includes("error");
    const filled = styleKey.includes("fill");
    const whiteBar = styleKey.includes("white");
    if (dismissed) {
      return (
        <button type="button" onClick={() => setDismissed(false)} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700">
          <RotateCcw className="h-3.5 w-3.5" /> Restore {title}
        </button>
      );
    }
    return (
      <div
        role={isErr ? "alert" : "status"}
        className={cn(
          "flex w-full max-w-md items-center justify-between gap-3 rounded-xl border p-3.5 text-xs",
          filled
            ? isErr
              ? "border-rose-700 bg-rose-600 text-white"
              : "border-emerald-700 bg-emerald-600 text-white"
            : whiteBar
              ? cn("border-zinc-200 border-l-4 bg-white text-zinc-900", isErr ? "border-l-rose-600" : "border-l-emerald-600")
              : isErr
                ? "border-rose-200 bg-rose-50 text-rose-950"
                : "border-emerald-200 bg-emerald-50 text-emerald-950",
          className,
        )}
      >
        <div className="flex items-center gap-2.5">
          {isErr ? <AlertCircle className="h-4 w-4 shrink-0" /> : styleKey.includes("notification") ? <Bell className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
          <span className="font-medium">{title}</span>
        </div>
        <button type="button" onClick={() => setDismissed(true)} aria-label="Dismiss" className="rounded p-1 opacity-75 hover:opacity-100">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  if (category === "avatar") {
    const square = styleKey.includes("square") && !styleKey.includes("rounded");
    const group = styleKey.includes("group") || styleKey.includes("overlap") || styleKey.includes("list");
    if (group) {
      return (
        <div className={cn("flex -space-x-2", className)}>
          {["AL", "MK", "SR", "DJ"].map((ini, i) => (
            <span
              key={ini}
              style={{ backgroundColor: ACCENT_CYCLE[i % ACCENT_CYCLE.length] }}
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              {ini}
            </span>
          ))}
        </div>
      );
    }
    return (
      <div className={cn("relative inline-flex", className)}>
        <div
          style={{ backgroundColor: accent }}
          className={cn(
            "flex h-12 w-12 items-center justify-center text-xs font-semibold text-white",
            square ? "rounded-none" : styleKey.includes("medium") ? "rounded-xl" : "rounded-full",
          )}
        >
          UI
        </div>
        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
      </div>
    );
  }

  if (category === "badge") {
    return (
      <span
        style={styleKey.includes("offer") || styleKey.includes("green") ? { backgroundColor: accent, color: "#fff" } : undefined}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
          styleKey.includes("error")
            ? "border-rose-200 bg-rose-50 text-rose-800"
            : styleKey.includes("gradient")
              ? "border-indigo-200 bg-gradient-to-r from-indigo-50 to-teal-50 text-indigo-800"
              : "border-zinc-200 bg-white text-zinc-800",
          className,
        )}
      >
        {styleKey.includes("rating") ? <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> : styleKey.includes("tracking") ? <Tag className="h-3 w-3" /> : <Sparkles className="h-3 w-3" />}
        <span>{title}</span>
      </span>
    );
  }

  if (category === "banner" || category === "promotional") {
    const dark = styleKey.includes("dark") || styleKey.includes("ticket");
    return (
      <div
        className={cn(
          "flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs",
          dark ? "border-zinc-800 bg-zinc-950 text-white" : styleKey.includes("gradient") ? "border-indigo-200 bg-gradient-to-r from-indigo-600 to-teal-600 text-white" : "border-zinc-200 bg-white text-zinc-900",
          className,
        )}
      >
        <span className="font-medium">{title} — Free MIT open-source templates &amp; blocks</span>
        <button type="button" className={cn("inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold", dark || styleKey.includes("gradient") ? "bg-white text-zinc-950" : "bg-zinc-950 text-white")}>
          Explore <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    );
  }

  if (category === "cookie-policy") {
    return (
      <div className={cn("flex w-full max-w-md items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm", className)}>
        <div className="flex items-center gap-2.5">
          <Cookie className="h-4 w-4 shrink-0 text-amber-600" />
          <span className="font-medium text-zinc-900">{title}</span>
        </div>
        <button type="button" onClick={() => setDismissed((d) => !d)} className="rounded-lg bg-zinc-950 px-3 py-1.5 text-[11px] font-semibold text-white">
          {dismissed ? "Saved" : "Accept"}
        </button>
      </div>
    );
  }

  if (category === "progress-bar") {
    return (
      <div className={cn("w-full max-w-sm space-y-2", className)}>
        <div className="flex justify-between text-xs font-medium text-zinc-700">
          <span>{title}</span>
          <span className="font-mono">{progress}%</span>
        </div>
        <div role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-200">
          <div style={{ width: `${progress}%`, backgroundColor: accent }} className="h-full transition-all" />
        </div>
        <button type="button" onClick={() => setProgress((p) => (p >= 95 ? 25 : p + 15))} className="text-[11px] font-medium text-zinc-600 underline">
          Increment step
        </button>
      </div>
    );
  }

  if (category === "socials") {
    return (
      <div className={cn("w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-xs", className)}>
        <div className="flex items-center justify-between">
          <span className="font-semibold text-zinc-950">@openuilib</span>
          <span className="text-zinc-400">{title}</span>
        </div>
        <p className="mt-2 text-zinc-700">Clean copy-ready Tailwind v4 primitives across every viewport.</p>
        {styleKey.includes("poll") && (
          <div className="mt-3 space-y-1.5">
            {["React TSX", "Plain JSX"].map((opt, idx) => (
              <button key={opt} type="button" onClick={() => setVoted(idx)} className={cn("flex w-full justify-between rounded-lg border px-2.5 py-1.5", voted === idx ? "border-zinc-900 bg-zinc-50 font-semibold" : "border-zinc-200")}>
                <span>{opt}</span>
                {voted !== null && <span>{idx === 0 ? "72%" : "28%"}</span>}
              </button>
            ))}
          </div>
        )}
        <div className="mt-3 flex items-center gap-4 text-zinc-400">
          <Heart className="h-3.5 w-3.5" />
          <Repeat2 className="h-3.5 w-3.5" />
          <Share className="h-3.5 w-3.5" />
        </div>
      </div>
    );
  }

  // modal
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <button type="button" onClick={() => setModalOpen((o) => !o)} style={{ backgroundColor: accent }} className="rounded-xl px-4 py-2.5 text-xs font-semibold text-white">
        {modalOpen ? "Close Dialog Preview" : `Open ${title}`}
      </button>
      {modalOpen && (
        <div role="dialog" aria-label={title} className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-lg text-xs">
          <p className="font-semibold text-zinc-950">{title}</p>
          <p className="mt-1 text-zinc-600">Accessible dialog state verified.</p>
        </div>
      )}
    </div>
  );
}
