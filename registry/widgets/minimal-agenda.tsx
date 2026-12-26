"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const INITIAL_TASKS = [
  { id: "1", time: "09:30", title: "Review PR #184 tokens", done: true },
  { id: "2", time: "11:00", title: "Publish UI changelog", done: false },
  { id: "3", time: "14:30", title: "Accessibility audit", done: false },
];

export function MinimalAgendaWidget({ className }: { className?: string }) {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const toggle = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <div
      className={cn(
        "w-full max-w-xs space-y-2 rounded-3xl border border-zinc-200 bg-white p-4 shadow-xs",
        className,
      )}
    >
      <p className="px-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
        Today&apos;s Agenda
      </p>
      <ul className="space-y-1.5">
        {tasks.map((task) => (
          <li key={task.id}>
            <button
              type="button"
              onClick={() => toggle(task.id)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-2 text-left text-xs transition-colors hover:bg-zinc-50"
            >
              <span
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded border",
                  task.done ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300",
                )}
              >
                {task.done && <Check className="h-3 w-3" />}
              </span>
              <span className="font-mono text-[11px] text-zinc-400">{task.time}</span>
              <span className={cn("truncate font-medium", task.done ? "line-through text-zinc-400" : "text-zinc-900")}>
                {task.title}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
