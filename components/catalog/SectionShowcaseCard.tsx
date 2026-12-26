"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Check, Code2, Copy, Eye, ExternalLink, Moon, Sun } from "lucide-react";
import type { ComponentMeta } from "@/data/components";
import { getRegistryComponent } from "@/lib/registry";
import { buildSingleFileHtml } from "@/lib/code-formats";
import { copyToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

type CodeFormat = "html" | "jsx" | "tsx";

interface ComponentCodePayload {
  tsx: string;
  jsx: string;
}

export function SectionShowcaseCard({ item }: { item: ComponentMeta }) {
  const [viewMode, setViewMode] = useState<"view" | "code">("view");
  const [format, setFormat] = useState<CodeFormat>("html");
  const [darkStage, setDarkStage] = useState(false);
  const [inView, setInView] = useState(false);
  const [copied, setCopied] = useState(false);
  const [capturedHtml, setCapturedHtml] = useState("");
  const [codeData, setCodeData] = useState<ComponentCodePayload | null>(null);
  const [loadingCode, setLoadingCode] = useState(false);

  const cardRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const Component = useMemo(() => getRegistryComponent(item.slug), [item.slug]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: "280px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const ensureSourceLoaded = async () => {
    if (codeData || loadingCode) return codeData;
    setLoadingCode(true);
    try {
      const res = await fetch(`/api/component-code/${item.slug}`);
      if (res.ok) {
        const json = (await res.json()) as ComponentCodePayload;
        setCodeData(json);
        return json;
      }
    } catch {
      // Fallback handled below
    } finally {
      setLoadingCode(false);
    }
    return null;
  };

  const getCurrentHtmlCode = () => {
    const domHtml = stageRef.current?.innerHTML || capturedHtml || `<div class="p-4">${item.name}</div>`;
    return buildSingleFileHtml({
      title: item.name,
      bodyHtml: domHtml,
      darkStage,
    });
  };

  const handleSwitchMode = async (next: "view" | "code") => {
    if (next === "code" && stageRef.current) {
      setCapturedHtml(stageRef.current.innerHTML);
    }
    setViewMode(next);
    if (next === "code" && format !== "html") {
      await ensureSourceLoaded();
    }
  };

  const handleFormatChange = async (nextFmt: CodeFormat) => {
    setFormat(nextFmt);
    if (nextFmt !== "html") {
      await ensureSourceLoaded();
    } else if (stageRef.current) {
      setCapturedHtml(stageRef.current.innerHTML);
    }
  };

  const activeCodeString = useMemo(() => {
    if (format === "html") {
      const raw = capturedHtml || stageRef.current?.innerHTML || `<div>${item.name}</div>`;
      return buildSingleFileHtml({ title: item.name, bodyHtml: raw, darkStage });
    }
    if (codeData) {
      return format === "jsx" ? codeData.jsx : codeData.tsx;
    }
    return loadingCode ? `// Loading ${format.toUpperCase()} source...` : item.usageSnippet;
  }, [format, capturedHtml, codeData, darkStage, item.name, item.usageSnippet, loadingCode]);

  const handleCopy = async () => {
    let textToCopy = activeCodeString;
    if (format === "html") {
      textToCopy = getCurrentHtmlCode();
    } else if (!codeData) {
      const loaded = await ensureSourceLoaded();
      if (loaded) textToCopy = format === "jsx" ? loaded.jsx : loaded.tsx;
    }
    const ok = await copyToClipboard(textToCopy);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      id={item.slug}
      ref={cardRef}
      aria-labelledby={`heading-${item.slug}`}
      className="min-w-0 scroll-mt-20 space-y-3"
    >
      {/* PrebuiltUI Header Bar */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-2.5">
          <a href={`#${item.slug}`} className="group flex min-w-0 items-center gap-2">
            <h2
              id={`heading-${item.slug}`}
              className="truncate text-base font-semibold tracking-tight text-zinc-950 group-hover:text-teal-700 sm:text-lg"
            >
              {item.name}
            </h2>
          </a>
          <span className="shrink-0 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] uppercase text-zinc-600">
            {item.category}
          </span>
        </div>

        {/* View/Code, Format (HTML CSS+JS / React JSX / TSX), Copy, Playground */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label={`${item.name} display mode`}
            className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "view"}
              onClick={() => handleSwitchMode("view")}
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                viewMode === "view" ? "bg-white text-zinc-950 shadow-xs" : "text-zinc-600 hover:text-zinc-950",
              )}
            >
              <Eye className="h-3.5 w-3.5" />
              View
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "code"}
              onClick={() => handleSwitchMode("code")}
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                viewMode === "code" ? "bg-white text-zinc-950 shadow-xs" : "text-zinc-600 hover:text-zinc-950",
              )}
            >
              <Code2 className="h-3.5 w-3.5" />
              Code
            </button>
          </div>

          <select
            aria-label={`Code format for ${item.name}`}
            value={format}
            onChange={(e) => handleFormatChange(e.target.value as CodeFormat)}
            className="h-8 rounded-lg border border-zinc-200 bg-white px-2 text-xs font-medium text-zinc-800 focus:border-zinc-400 focus:outline-none"
          >
            <option value="html">HTML (CSS &amp; JS)</option>
            <option value="jsx">React (JSX)</option>
            <option value="tsx">React (TSX)</option>
          </select>

          <button
            type="button"
            onClick={() => setDarkStage((d) => !d)}
            aria-label={darkStage ? "Switch to light stage" : "Switch to dark stage"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
          >
            {darkStage ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy ${format.toUpperCase()} code for ${item.name}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>

          <Link
            href={`/components/${item.slug}`}
            className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-950 px-2.5 text-xs font-medium text-white hover:bg-zinc-800"
          >
            <span>Open in Playground</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Stage / Code Container */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs">
        <div
          className={cn(
            "relative flex min-h-[200px] w-full items-center justify-center overflow-x-auto p-6 transition-colors sm:p-8",
            darkStage ? "bg-zinc-950 text-zinc-50" : "bg-zinc-50/70 text-zinc-950",
            viewMode === "code" && "hidden",
          )}
        >
          <div ref={stageRef} className={cn("mx-auto flex items-center justify-center", item.isFullWidth ? "w-full" : "max-w-full")}>
            {inView && Component ? (
              <Suspense fallback={<span className="text-xs text-zinc-400">Loading preview...</span>}>
                <Component />
              </Suspense>
            ) : (
              <span className="text-xs text-zinc-400">Loading preview...</span>
            )}
          </div>
        </div>

        {viewMode === "code" && (
          <div className="bg-zinc-950 text-zinc-100">
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2 text-[11px] font-mono text-zinc-400">
              <span>
                {format === "html"
                  ? "index.html (Single File: HTML + CSS + JS)"
                  : format === "jsx"
                    ? `${item.slug}.jsx (React JS)`
                    : `${item.filePath}`}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-200 hover:bg-zinc-700"
              >
                {copied ? "Copied!" : "Copy snippet"}
              </button>
            </div>
            <pre className="max-h-[420px] overflow-auto p-4 font-mono text-xs leading-6 text-zinc-100">
              <code>{activeCodeString}</code>
            </pre>
          </div>
        )}
      </div>
    </section>
  );
}
