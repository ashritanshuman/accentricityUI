"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Home,
  Mail,
  MessageSquare,
  Mic,
  Paperclip,
  Plus,
  Search,
  Send,
  Settings,
  Shield,
  Sparkles,
  Trash2,
  Upload,
  User,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface PrebuiltControlProps {
  title: string;
  category: string;
  styleKey: string;
  index: number;
  label?: string;
  accentColor?: string;
  className?: string;
}

const ACCENT_CYCLE = ["#4f46e5", "#0f766e", "#2563eb", "#db2777", "#d97706", "#059669"];

export function PrebuiltButtonControl({
  title,
  styleKey,
  index,
  label,
  accentColor,
  className,
}: PrebuiltControlProps) {
  const [clicked, setClicked] = useState(0);
  const accent = accentColor || ACCENT_CYCLE[index % ACCENT_CYCLE.length];
  const text = label || title.replace(/Buttons?/i, "").trim() || "Click Action";

  if (styleKey.includes("flat-edge")) {
    return (
      <div className={cn("flex flex-wrap items-center gap-3", className)}>
        <button
          type="button"
          onClick={() => setClicked((c) => c + 1)}
          style={{ backgroundColor: accent }}
          className="h-10 rounded-none px-5 text-xs font-semibold uppercase tracking-wider text-white shadow-[4px_4px_0_0_#09090b] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          {clicked ? `Triggered (${clicked})` : text}
        </button>
        <button
          type="button"
          onClick={() => setClicked((c) => c + 1)}
          className="h-10 rounded-none border-2 border-zinc-950 bg-white px-5 text-xs font-semibold uppercase tracking-wider text-zinc-950 hover:bg-zinc-950 hover:text-white transition-colors"
        >
          Secondary
        </button>
      </div>
    );
  }

  if (styleKey.includes("colorful-border")) {
    return (
      <div className={cn("inline-flex rounded-full bg-gradient-to-r from-pink-500 via-indigo-500 to-teal-400 p-[2px]", className)}>
        <button
          type="button"
          onClick={() => setClicked((c) => c + 1)}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-zinc-950 px-5 text-xs font-semibold text-white transition-colors hover:bg-zinc-900"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          <span>{clicked ? `${text} (${clicked})` : text}</span>
        </button>
      </div>
    );
  }

  if (styleKey.includes("bottom-border")) {
    return (
      <button
        type="button"
        onClick={() => setClicked((c) => c + 1)}
        style={{ borderBottomColor: accent }}
        className={cn(
          "group relative inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-200 border-b-4 bg-white px-5 text-xs font-semibold text-zinc-900 transition-all hover:bg-zinc-50 active:translate-y-0.5 active:border-b-2",
          className,
        )}
      >
        <span>{clicked ? `Clicked ${clicked}x` : text}</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </button>
    );
  }

  if (styleKey.includes("rolling-text")) {
    return (
      <button
        type="button"
        onClick={() => setClicked((c) => c + 1)}
        style={{ backgroundColor: accent }}
        className={cn(
          "group relative inline-flex h-10 items-center overflow-hidden rounded-full px-6 text-xs font-semibold text-white shadow-sm",
          className,
        )}
      >
        <span className="inline-flex items-center gap-1.5 transition-transform duration-300 group-hover:-translate-y-9">
          <span>{text}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 flex translate-y-9 items-center justify-center gap-1.5 transition-transform duration-300 group-hover:translate-y-0"
        >
          <span>{clicked ? `Active (${clicked})` : "Get Started"}</span>
        </span>
      </button>
    );
  }

  if (styleKey.includes("glass-border")) {
    return (
      <div className={cn("inline-flex rounded-2xl border border-white/40 bg-zinc-900/5 p-1 backdrop-blur-md shadow-sm", className)}>
        <button
          type="button"
          onClick={() => setClicked((c) => c + 1)}
          className="inline-flex h-9 items-center gap-2 rounded-xl bg-white/85 px-4 text-xs font-semibold text-zinc-950 shadow-xs ring-1 ring-zinc-200 hover:bg-white"
        >
          <Zap className="h-3.5 w-3.5" style={{ color: accent }} />
          <span>{clicked ? `Activated (${clicked})` : text}</span>
        </button>
      </div>
    );
  }

  if (styleKey.includes("dual-border")) {
    return (
      <button
        type="button"
        onClick={() => setClicked((c) => c + 1)}
        className={cn(
          "inline-flex h-11 items-center gap-2 rounded-xl border-2 border-zinc-950 bg-white px-5 text-xs font-semibold text-zinc-950 ring-2 ring-zinc-200 ring-offset-2 transition-all hover:bg-zinc-950 hover:text-white",
          className,
        )}
      >
        <span>{clicked ? `${text} · ${clicked}` : text}</span>
      </button>
    );
  }

  if (styleKey.includes("circle-border")) {
    return (
      <button
        type="button"
        onClick={() => setClicked((c) => c + 1)}
        style={{ borderColor: accent }}
        className={cn(
          "inline-flex h-10 items-center gap-2 rounded-full border-2 bg-white px-5 text-xs font-semibold text-zinc-900 transition-transform hover:scale-105",
          className,
        )}
      >
        <span style={{ backgroundColor: accent }} className="h-2 w-2 rounded-full" />
        <span>{clicked ? `Pressed (${clicked})` : text}</span>
      </button>
    );
  }

  if (styleKey.includes("download")) {
    return (
      <button
        type="button"
        onClick={() => setClicked((c) => c + 1)}
        style={{ backgroundColor: accent }}
        className={cn(
          "inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold text-white shadow-sm hover:opacity-90",
          className,
        )}
      >
        <Download className="h-3.5 w-3.5" />
        <span>{clicked ? "Downloaded Asset" : "Download Package"}</span>
      </button>
    );
  }

  if (styleKey.includes("compact-message") || styleKey.includes("communication")) {
    return (
      <div className={cn("inline-flex items-center gap-2", className)}>
        <button
          type="button"
          onClick={() => setClicked((c) => c + 1)}
          style={{ backgroundColor: accent }}
          className="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-white"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>{clicked ? `Sent (${clicked})` : "Message"}</span>
        </button>
        <button
          type="button"
          onClick={() => setClicked((c) => c + 1)}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Email</span>
        </button>
      </div>
    );
  }

  if (styleKey.includes("variants") || styleKey.includes("bordered") || styleKey.includes("easy-access")) {
    return (
      <div className={cn("flex flex-wrap items-center gap-2", className)}>
        <button
          type="button"
          onClick={() => setClicked((c) => c + 1)}
          style={{ backgroundColor: accent }}
          className="h-9 rounded-lg px-4 text-xs font-semibold text-white hover:opacity-90"
        >
          Primary {clicked > 0 ? `(${clicked})` : ""}
        </button>
        <button
          type="button"
          onClick={() => setClicked((c) => c + 1)}
          className="h-9 rounded-lg border border-zinc-300 bg-white px-4 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
        >
          Outline
        </button>
        <button
          type="button"
          onClick={() => setClicked((c) => c + 1)}
          className="h-9 rounded-lg bg-zinc-100 px-4 text-xs font-semibold text-zinc-700 hover:bg-zinc-200"
        >
          Soft
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setClicked((c) => c + 1)}
      style={{ backgroundColor: accent, boxShadow: `0 6px 20px -4px ${accent}66` }}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold text-white transition-all hover:scale-[1.02] hover:opacity-95 active:scale-95",
        className,
      )}
    >
      <Sparkles className="h-3.5 w-3.5" />
      <span>{clicked ? `${text} (${clicked})` : text}</span>
    </button>
  );
}

export function PrebuiltInputOrControl({
  title,
  category,
  styleKey,
  index,
  label,
  accentColor,
  className,
}: PrebuiltControlProps) {
  const accent = accentColor || ACCENT_CYCLE[index % ACCENT_CYCLE.length];
  const [val, setVal] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  const [checked, setChecked] = useState(index % 2 === 0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [page, setPage] = useState(2);
  const [openMenu, setOpenMenu] = useState(false);

  if (category === "inputs") {
    if (styleKey.includes("upload")) {
      return (
        <label className={cn("flex w-full max-w-sm cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-zinc-300 bg-zinc-50/70 p-6 text-center hover:border-zinc-400", className)}>
          <Upload className="h-6 w-6 text-zinc-500" />
          <span className="text-xs font-semibold text-zinc-900">{title}</span>
          <span className="text-[11px] text-zinc-500">{val || "Drop SVG, PNG, or TSX up to 10MB"}</span>
          <input
            type="file"
            className="sr-only"
            onChange={(e) => setVal(e.target.files?.[0]?.name || "asset-uploaded.tsx")}
          />
        </label>
      );
    }

    if (styleKey.includes("chat") || styleKey.includes("message")) {
      return (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (val.trim()) {
              setSent(val.trim());
              setVal("");
            }
          }}
          className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-3 shadow-xs", className)}
        >
          <div className="flex items-center gap-2">
            <Paperclip className="h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              placeholder={label || "Write a message or prompt..."}
              aria-label={title}
              className="min-w-0 flex-1 bg-transparent text-xs text-zinc-900 focus:outline-none"
            />
            <button
              type="submit"
              style={{ backgroundColor: accent }}
              aria-label="Send message"
              className="flex h-8 w-8 items-center justify-center rounded-xl text-white"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
          {sent && <p className="mt-2 text-[11px] text-emerald-700">Sent: {sent}</p>}
        </form>
      );
    }

    if (styleKey.includes("subscribe") || styleKey.includes("join") || styleKey.includes("email")) {
      return (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (val.trim()) setSent(val.trim());
          }}
          className={cn("flex w-full max-w-md items-center gap-2 rounded-full border border-zinc-200 bg-white p-1.5 shadow-xs", className)}
        >
          <Mail className="ml-2.5 h-4 w-4 text-zinc-400" />
          <input
            type="email"
            required
            value={val}
            onChange={(e) => setVal(e.target.value)}
            placeholder="you@domain.com"
            aria-label={title}
            className="min-w-0 flex-1 bg-transparent text-xs text-zinc-900 focus:outline-none"
          />
          <button
            type="submit"
            style={{ backgroundColor: accent }}
            className="h-8 rounded-full px-4 text-xs font-semibold text-white"
          >
            {sent ? "Joined" : "Subscribe"}
          </button>
        </form>
      );
    }

    return (
      <label className={cn("block w-full max-w-xs space-y-1.5 text-xs", className)}>
        <span className="font-medium text-zinc-800">{label || title}</span>
        <div className="flex h-10 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 focus-within:border-zinc-400">
          <User className="h-3.5 w-3.5 text-zinc-400" />
          <input
            type="text"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            placeholder="Enter value..."
            className="min-w-0 flex-1 bg-transparent text-xs text-zinc-900 focus:outline-none"
          />
        </div>
      </label>
    );
  }

  if (category === "search-bar") {
    const rounded = styleKey.includes("rounded");
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (val.trim()) setSent(val.trim());
        }}
        className={cn(
          "flex h-11 w-full max-w-md items-center gap-2 border border-zinc-200 bg-white px-3 shadow-xs",
          rounded ? "rounded-full" : "rounded-xl",
          className,
        )}
      >
        <Search className="h-4 w-4 text-zinc-400" />
        <input
          type="search"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder={sent ? `Searched: ${sent}` : `${title}...`}
          aria-label={title}
          className="min-w-0 flex-1 bg-transparent text-xs text-zinc-900 focus:outline-none"
        />
        {styleKey.includes("microphone") && (
          <button type="button" onClick={() => setVal("Voice query ready")} aria-label="Voice search" className="rounded-full p-1.5 text-zinc-500 hover:bg-zinc-100">
            <Mic className="h-3.5 w-3.5" />
          </button>
        )}
        {styleKey.includes("button") && (
          <button type="submit" style={{ backgroundColor: accent }} className="h-8 rounded-lg px-3 text-xs font-semibold text-white">
            Search
          </button>
        )}
      </form>
    );
  }

  if (category === "checkbox") {
    const isRadio = styleKey.includes("radio");
    const filled = styleKey.includes("filled") || styleKey.includes("dot");
    return (
      <label className={cn("inline-flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-xs font-medium text-zinc-900", className)}>
        <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="sr-only" />
        <span
          style={checked ? { backgroundColor: filled ? accent : "transparent", borderColor: accent } : undefined}
          className={cn(
            "flex h-5 w-5 items-center justify-center border-2 transition-colors",
            isRadio ? "rounded-full" : "rounded-md",
            !checked && "border-zinc-300 bg-white",
          )}
        >
          {checked &&
            (isRadio || styleKey.includes("dot") ? (
              <span style={{ backgroundColor: filled ? "#fff" : accent }} className="h-2 w-2 rounded-full" />
            ) : (
              <Check className="h-3.5 w-3.5 text-white" />
            ))}
        </span>
        <span>{title}</span>
      </label>
    );
  }

  if (category === "toggle-switch") {
    const dark = styleKey.includes("dark");
    const big = styleKey.includes("big");
    return (
      <div className={cn("inline-flex items-center gap-3 rounded-xl border px-3.5 py-2.5", dark ? "border-zinc-800 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-900", className)}>
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          aria-label={title}
          onClick={() => setChecked((c) => !c)}
          style={checked ? { backgroundColor: accent } : undefined}
          className={cn(
            "relative inline-flex items-center rounded-full p-1 transition-colors",
            big ? "h-8 w-14" : "h-6 w-11",
            !checked && "bg-zinc-300",
          )}
        >
          <span
            className={cn(
              "inline-block rounded-full bg-white shadow-xs transition-transform",
              big ? "h-6 w-6" : "h-4 w-4",
              checked ? (big ? "translate-x-6" : "translate-x-5") : "translate-x-0",
            )}
          />
        </button>
        <span className="text-xs font-medium">{title}</span>
      </div>
    );
  }

  if (category === "breadcrumbs") {
    const slash = styleKey.includes("slash");
    const items = ["Home", "Library", "UI Kit", title];
    return (
      <nav aria-label="Breadcrumb" className={cn("inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs", className)}>
        {items.map((item, i) => (
          <React.Fragment key={item}>
            {i > 0 && (slash ? <span className="text-zinc-300">/</span> : <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />)}
            <span className={cn("inline-flex items-center gap-1", i === items.length - 1 ? "font-semibold text-zinc-950" : "text-zinc-500")}>
              {i === 0 && <Home className="h-3 w-3" />}
              {item}
            </span>
          </React.Fragment>
        ))}
      </nav>
    );
  }

  if (category === "pagination") {
    const square = styleKey.includes("square");
    const filled = styleKey.includes("filled");
    return (
      <nav aria-label="Pagination" className={cn("inline-flex items-center gap-1.5", className)}>
        <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} aria-label="Previous" className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50">
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        {[1, 2, 3, 4].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setPage(n)}
            style={page === n && !square ? { backgroundColor: accent } : undefined}
            className={cn(
              "flex h-8 w-8 items-center justify-center text-xs font-medium transition-colors",
              square ? "rounded-md border" : "rounded-full",
              page === n
                ? square
                  ? "border-zinc-950 bg-zinc-100 font-semibold text-zinc-950"
                  : filled
                    ? "text-white shadow-xs"
                    : "text-white"
                : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50",
            )}
          >
            {n}
          </button>
        ))}
        <button type="button" onClick={() => setPage((p) => Math.min(4, p + 1))} aria-label="Next" className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50">
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </nav>
    );
  }

  if (category === "tabs") {
    const tabs = ["Overview", "Tokens", "Usage"];
    const rounded = styleKey.includes("rounded") || styleKey.includes("simple");
    return (
      <div className={cn("w-full max-w-md space-y-2.5", className)}>
        <div role="tablist" className={cn("flex gap-1.5", rounded ? "inline-flex rounded-full bg-zinc-100 p-1" : "border-b border-zinc-200 gap-4")}>
          {tabs.map((t, idx) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "text-xs font-medium transition-colors",
                rounded
                  ? cn("rounded-full px-3.5 py-1", activeIdx === idx ? "bg-white text-zinc-950 shadow-xs" : "text-zinc-600")
                  : cn("border-b-2 pb-2", activeIdx === idx ? "border-zinc-950 text-zinc-950" : "border-transparent text-zinc-500"),
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="rounded-xl border border-zinc-200 bg-white p-3.5 text-xs text-zinc-600">
          Active panel: <strong className="text-zinc-950">{tabs[activeIdx]}</strong> — Ready for clean TSX/JSX integration.
        </div>
      </div>
    );
  }

  if (category === "tooltips") {
    return (
      <div className={cn("relative inline-flex items-center gap-2 pt-8", className)}>
        <button
          type="button"
          onMouseEnter={() => setOpenMenu(true)}
          onMouseLeave={() => setOpenMenu(false)}
          onFocus={() => setOpenMenu(true)}
          onBlur={() => setOpenMenu(false)}
          style={{ backgroundColor: accent }}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold text-white"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{title}</span>
        </button>
        <div
          role="tooltip"
          className={cn(
            "pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-white shadow-md transition-opacity",
            openMenu ? "opacity-100" : "opacity-85",
          )}
        >
          Accessible Tooltip
        </div>
      </div>
    );
  }

  // menu & dropdowns
  return (
    <div className={cn("relative inline-block text-left", className)}>
      <button
        type="button"
        onClick={() => setOpenMenu((o) => !o)}
        aria-expanded={openMenu}
        className="inline-flex h-10 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-900 shadow-xs hover:bg-zinc-50"
      >
        <Settings className="h-3.5 w-3.5 text-zinc-500" />
        <span>{title}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 text-zinc-400 transition-transform", openMenu && "rotate-180")} />
      </button>
      {openMenu && (
        <div role="menu" className="absolute left-0 z-30 mt-2 w-48 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg">
          {[
            { l: "Profile", ic: Shield },
            { l: "Copy Link", ic: Copy },
            { l: "Archive", ic: Trash2 },
          ].map((m) => (
            <button
              key={m.l}
              type="button"
              role="menuitem"
              onClick={() => setOpenMenu(false)}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-zinc-700 hover:bg-zinc-100"
            >
              <m.ic className="h-3.5 w-3.5 text-zinc-400" />
              {m.l}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
