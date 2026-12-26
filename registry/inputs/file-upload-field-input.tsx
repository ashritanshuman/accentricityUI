"use client";

import React, { useId, useRef, useState } from "react";
import { FileText, Trash2, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

export interface UploadedFileItem {
  name: string;
  size: number;
}

export interface FileUploadFieldInputProps {
  label?: string;
  hint?: string;
  accept?: string;
  disabled?: boolean;
  onFilesChange?: (files: UploadedFileItem[]) => void;
  className?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileUploadFieldInput({
  label = "Attachments",
  hint = "PNG, JPG, PDF, or TSX up to 10 MB",
  accept = "*",
  disabled = false,
  onFilesChange,
  className,
}: FileUploadFieldInputProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<UploadedFileItem[]>([
    { name: "design-tokens.json", size: 4280 },
  ]);

  const addFileList = (list: FileList | null) => {
    if (!list || disabled) return;
    const incoming = Array.from(list).map((f) => ({ name: f.name, size: f.size }));
    const next = [...files, ...incoming];
    setFiles(next);
    onFilesChange?.(next);
  };

  const removeAt = (idx: number) => {
    const next = files.filter((_, i) => i !== idx);
    setFiles(next);
    onFilesChange?.(next);
  };

  return (
    <div className={cn("w-full max-w-md space-y-2.5", className)}>
      <label htmlFor={id} className="block text-xs font-medium text-zinc-700">
        {label}
      </label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFileList(e.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-colors",
          dragging ? "border-zinc-900 bg-zinc-100" : "border-zinc-200 bg-zinc-50/60",
          disabled && "opacity-50",
        )}
      >
        <UploadCloud className="h-6 w-6 text-zinc-400" />
        <p className="mt-2 text-xs font-medium text-zinc-800">
          Drag &amp; drop files here, or{" "}
          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="text-teal-700 underline underline-offset-2 hover:text-teal-800"
          >
            browse
          </button>
        </p>
        <p className="mt-1 text-[11px] text-zinc-500">{hint}</p>
        <input
          ref={inputRef}
          id={id}
          type="file"
          multiple
          accept={accept}
          disabled={disabled}
          onChange={(e) => addFileList(e.target.files)}
          className="sr-only"
        />
      </div>

      {files.length > 0 && (
        <ul className="space-y-1.5">
          {files.map((file, idx) => (
            <li
              key={`${file.name}-${idx}`}
              className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs"
            >
              <div className="flex min-w-0 items-center gap-2">
                <FileText className="h-4 w-4 shrink-0 text-zinc-400" />
                <span className="truncate font-medium text-zinc-800">{file.name}</span>
                <span className="shrink-0 font-mono text-[11px] text-zinc-400">
                  {formatBytes(file.size)}
                </span>
              </div>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => removeAt(idx)}
                className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
