"use client";

import React, { useState } from "react";
import { Check, ChevronDown, ChevronUp, Copy, Download, Terminal } from "lucide-react";
import type { LoadedSourceFile } from "@/lib/source-loader";
import { copyToClipboard, downloadTextFile } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

interface CodeViewerProps {
  files: LoadedSourceFile[];
  installCommand: string;
  importStatement: string;
}

export function CodeViewer({
  files,
  installCommand,
  importStatement,
}: CodeViewerProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeFile = files[activeIdx] ?? files[0];

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 1800);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-2.5 text-xs">
          <Terminal className="h-4 w-4 shrink-0 text-zinc-500" />
          <code className="truncate font-mono text-zinc-800">{installCommand}</code>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleCopy("install", installCommand)}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
          >
            {copiedKey === "install" ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Copied install
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy install
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => handleCopy("import", importStatement)}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
          >
            {copiedKey === "import" ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Copied import
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy import
              </>
            )}
          </button>
        </div>
      </div>

      {activeFile && (
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 bg-zinc-50/80 px-3 py-2">
            <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Source files">
              {files.map((file, idx) => (
                <button
                  key={file.filename}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "rounded-md px-2.5 py-1 font-mono text-xs transition-colors",
                    idx === activeIdx
                      ? "bg-white font-medium text-zinc-950 shadow-xs ring-1 ring-zinc-200"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900",
                  )}
                >
                  {file.filename.split("/").pop()}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowLineNumbers((v) => !v)}
                className="rounded-md px-2 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-200/60"
              >
                {showLineNumbers ? "Hide lines" : "Show lines"}
              </button>
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-200/60"
              >
                {expanded ? (
                  <>
                    <ChevronUp className="h-3 w-3" /> Collapse
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3 w-3" /> Expand
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    activeFile.filename.split("/").pop() || "component.tsx",
                    activeFile.code,
                  )
                }
                aria-label={`Download ${activeFile.filename}`}
                className="inline-flex h-7 items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 hover:bg-zinc-100"
              >
                <Download className="h-3 w-3" />
                Download
              </button>
              <button
                type="button"
                onClick={() => handleCopy("source", activeFile.code)}
                aria-label={`Copy ${activeFile.filename} source code`}
                className="inline-flex h-7 items-center gap-1 rounded-md bg-zinc-900 px-2.5 text-[11px] font-medium text-white hover:bg-zinc-800"
              >
                {copiedKey === "source" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy code
                  </>
                )}
              </button>
            </div>
          </div>

          <div
            className={cn(
              "overflow-x-auto text-xs leading-6 [&_.shiki]:bg-transparent! [&_.shiki]:p-4",
              showLineNumbers &&
                "[&_code]:[counter-reset:line] [&_.line]:before:mr-5 [&_.line]:before:inline-block [&_.line]:before:w-6 [&_.line]:before:text-right [&_.line]:before:text-zinc-300 [&_.line]:before:content-[counter(line)] [&_.line]:before:[counter-increment:line]",
              expanded ? "max-h-none" : "max-h-[420px] overflow-y-auto",
            )}
            dangerouslySetInnerHTML={{ __html: activeFile.highlightedHtml }}
          />
        </div>
      )}
    </div>
  );
}
