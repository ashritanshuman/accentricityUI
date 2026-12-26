"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function ContactProfileCard({
  name = "Elena Vance",
  role = "Design Engineering",
  email = "elena@openui.dev",
  location = "Zurich, CH",
  className,
}: {
  name?: string;
  role?: string;
  email?: string;
  location?: string;
  className?: string;
}) {
  return (
    <div className={cn("w-full max-w-sm rounded-2xl border border-stone-300 bg-[#faf8f5] p-6", className)}>
      <p className="font-mono text-[10px] uppercase tracking-widest text-stone-500">Directory Entry</p>
      <h3 className="mt-1 font-serif-editorial text-2xl text-stone-950">{name}</h3>
      <dl className="mt-4 divide-y divide-stone-200 text-xs">
        <div className="flex justify-between py-2"><dt className="font-mono text-stone-400">ROLE</dt><dd className="text-stone-800">{role}</dd></div>
        <div className="flex justify-between py-2"><dt className="font-mono text-stone-400">EMAIL</dt><dd className="font-mono text-stone-800">{email}</dd></div>
        <div className="flex justify-between py-2"><dt className="font-mono text-stone-400">BASE</dt><dd className="text-stone-800">{location}</dd></div>
      </dl>
    </div>
  );
}
