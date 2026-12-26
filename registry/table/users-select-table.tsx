"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

const USERS = [
  { id: "u1", name: "Ada Lovelace", email: "ada@compute.org", role: "Owner" },
  { id: "u2", name: "Alan Turing", email: "alan@bletchley.org", role: "Admin" },
  { id: "u3", name: "Grace Hopper", email: "grace@navy.mil", role: "Maintainer" },
];

export function UsersSelectTable({ className }: { className?: string }) {
  const [selected, setSelected] = useState<string[]>(["u1"]);
  const allSelected = selected.length === USERS.length;

  const toggleAll = () => {
    setSelected(allSelected ? [] : USERS.map((u) => u.id));
  };

  const toggleOne = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className={cn("w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs", className)}>
      <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs">
        <span className="font-semibold text-zinc-900">Workspace Users</span>
        <span className="font-mono text-zinc-500">{selected.length} selected</span>
      </div>
      <table className="w-full text-left text-xs">
        <thead className="border-b border-zinc-200 text-zinc-500">
          <tr>
            <th className="w-10 px-4 py-2.5">
              <input type="checkbox" aria-label="Select all users" checked={allSelected} onChange={toggleAll} />
            </th>
            <th className="px-4 py-2.5 font-medium">Name</th>
            <th className="px-4 py-2.5 font-medium">Role</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {USERS.map((u) => (
            <tr key={u.id} className="hover:bg-zinc-50/70">
              <td className="px-4 py-3">
                <input
                  type="checkbox"
                  aria-label={`Select ${u.name}`}
                  checked={selected.includes(u.id)}
                  onChange={() => toggleOne(u.id)}
                />
              </td>
              <td className="px-4 py-3">
                <p className="font-semibold text-zinc-950">{u.name}</p>
                <p className="text-[11px] text-zinc-500">{u.email}</p>
              </td>
              <td className="px-4 py-3 text-zinc-600">{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
