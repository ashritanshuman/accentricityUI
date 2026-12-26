"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const INITIAL = [
  { id: "t1", title: "Audit focus outlines across inputs", assignee: "AC", due: "Dec 21", done: true },
  { id: "t2", title: "Publish v1.2 release notes", assignee: "LK", due: "Dec 22", done: false },
  { id: "t3", title: "Verify mobile 360px mockups", assignee: "SR", due: "Dec 23", done: false },
];

export function TasksTable({ className }: { className?: string }) {
  const [tasks, setTasks] = useState(INITIAL);

  return (
    <div className={cn("w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs", className)}>
      <table className="w-full text-left text-xs">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
          <tr>
            <th className="px-4 py-3 font-medium">Task</th>
            <th className="px-4 py-3 font-medium">Owner</th>
            <th className="px-4 py-3 text-right font-medium">Due</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {tasks.map((t) => (
            <tr key={t.id} className="hover:bg-zinc-50/70">
              <td className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => setTasks((prev) => prev.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
                  className="flex cursor-pointer items-center gap-2.5 text-left"
                >
                  <span className={cn("flex h-4 w-4 items-center justify-center rounded border", t.done ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300")}>
                    {t.done && <Check className="h-3 w-3" />}
                  </span>
                  <span className={cn("font-medium", t.done ? "line-through text-zinc-400" : "text-zinc-900")}>{t.title}</span>
                </button>
              </td>
              <td className="px-4 py-3">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 font-mono text-[10px] font-semibold text-white">
                  {t.assignee}
                </span>
              </td>
              <td className="px-4 py-3 text-right font-mono text-zinc-500">{t.due}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
