import React from "react";

export function SiteLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="24"
        height="24"
        rx="7"
        className="fill-zinc-900"
      />
      <rect
        x="6.5"
        y="6.5"
        width="7"
        height="7"
        rx="2"
        className="fill-white"
      />
      <rect
        x="15.5"
        y="6.5"
        width="6"
        height="15"
        rx="2"
        className="fill-teal-400"
      />
      <rect
        x="6.5"
        y="15.5"
        width="7"
        height="6"
        rx="2"
        className="fill-zinc-400"
      />
    </svg>
  );
}
