"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PhoneMockupCard, type PhoneVariant } from "@/registry/mockups/phone";
import { IpadMockupCard, type IpadVariant } from "@/registry/mockups/ipad";
import { LaptopMockupCard } from "@/registry/mockups/laptop";
import { AppleWatchMockupCard, type WatchVariant } from "@/registry/mockups/apple-watch";
import { IpodMockupCard, type IpodVariant } from "@/registry/mockups/ipod";
import { BrowserMockupCard } from "@/registry/mockups/browser";
import { AddToCartButton } from "@/registry/buttons/add-to-cart-button";
import { PomodoroWidget } from "@/registry/widgets/pomodoro";
import { LoginForm } from "@/registry/forms/login-form";
import { cn } from "@/lib/utils";

type DeviceKind = "phone" | "ipad" | "laptop" | "apple-watch" | "ipod" | "browser";
type SlotPreset = "default" | "commerce" | "timer" | "login";

const DEVICES: Array<{ id: DeviceKind; label: string }> = [
  { id: "phone", label: "iPhone" },
  { id: "ipad", label: "iPad" },
  { id: "laptop", label: "Laptop" },
  { id: "apple-watch", label: "Watch" },
  { id: "ipod", label: "iPod" },
  { id: "browser", label: "Browser" },
];

export function DeviceStudio() {
  const [device, setDevice] = useState<DeviceKind>("phone");
  const [finish, setFinish] = useState("titanium");
  const [slot, setSlot] = useState<SlotPreset>("default");
  const [showNotch, setShowNotch] = useState(true);
  const [browserTheme, setBrowserTheme] = useState<"light" | "dark" | "transparent">("light");

  const slotContent =
    slot === "commerce" ? (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-4">
        <p className="text-xs font-medium text-zinc-500">Interactive Commerce Slot</p>
        <AddToCartButton />
      </div>
    ) : slot === "timer" ? (
      <div className="flex h-full items-center justify-center p-4">
        <PomodoroWidget />
      </div>
    ) : slot === "login" ? (
      <div className="flex h-full items-center justify-center p-3">
        <LoginForm />
      </div>
    ) : undefined;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="flex min-h-[460px] items-center justify-center overflow-x-auto rounded-3xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-10">
        {device === "phone" && (
          <PhoneMockupCard
            variant={(["titanium", "purple", "orange", "white", "cherry"].includes(finish) ? finish : "titanium") as PhoneVariant}
            showDynamicIsland={showNotch}
          >
            {slotContent}
          </PhoneMockupCard>
        )}
        {device === "ipad" && (
          <IpadMockupCard
            variant={(["space-gray", "space-black", "silver", "starlight", "blue", "purple", "pink", "yellow"].includes(finish) ? finish : "space-gray") as IpadVariant}
            showCamera={showNotch}
          >
            {slotContent}
          </IpadMockupCard>
        )}
        {device === "laptop" && (
          <LaptopMockupCard variant={finish === "titanium" ? "titanium" : "gray"}>
            {slotContent}
          </LaptopMockupCard>
        )}
        {device === "apple-watch" && (
          <AppleWatchMockupCard
            variant={(["black", "silver", "titanium", "starlight", "blue", "gold", "rose"].includes(finish) ? finish : "titanium") as WatchVariant}
          >
            {slotContent}
          </AppleWatchMockupCard>
        )}
        {device === "ipod" && (
          <IpodMockupCard
            variant={(["silver", "black", "white", "pink", "blue", "green", "red"].includes(finish) ? finish : "silver") as IpodVariant}
          />
        )}
        {device === "browser" && (
          <BrowserMockupCard theme={browserTheme}>
            {slotContent}
          </BrowserMockupCard>
        )}
      </div>

      <aside className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-5">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Device</h2>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {DEVICES.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDevice(d.id)}
                className={cn(
                  "cursor-pointer rounded-lg border px-2.5 py-2 text-xs font-medium",
                  device === d.id
                    ? "border-zinc-900 bg-zinc-900 text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
                )}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {device === "browser" ? (
          <label className="block space-y-1.5 text-xs">
            <span className="font-medium text-zinc-700">Browser Theme</span>
            <select
              value={browserTheme}
              onChange={(e) => setBrowserTheme(e.target.value as "light" | "dark" | "transparent")}
              className="h-9 w-full rounded-lg border border-zinc-200 px-2.5"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="transparent">Transparent</option>
            </select>
          </label>
        ) : (
          <label className="block space-y-1.5 text-xs">
            <span className="font-medium text-zinc-700">Finish</span>
            <select
              value={finish}
              onChange={(e) => setFinish(e.target.value)}
              className="h-9 w-full rounded-lg border border-zinc-200 px-2.5 capitalize"
            >
              {["titanium", "silver", "black", "purple", "orange", "cherry", "blue", "rose"].map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </label>
        )}

        {(device === "phone" || device === "ipad") && (
          <label className="flex items-center justify-between text-xs font-medium text-zinc-700">
            <span>{device === "phone" ? "Show Dynamic Island" : "Show Front Camera"}</span>
            <input type="checkbox" checked={showNotch} onChange={(e) => setShowNotch(e.target.checked)} />
          </label>
        )}

        {device !== "ipod" && (
          <label className="block space-y-1.5 text-xs">
            <span className="font-medium text-zinc-700">Screen Content Slot</span>
            <select
              value={slot}
              onChange={(e) => setSlot(e.target.value as SlotPreset)}
              className="h-9 w-full rounded-lg border border-zinc-200 px-2.5"
            >
              <option value="default">Default Screen</option>
              <option value="commerce">Add to Cart Demo</option>
              <option value="timer">Pomodoro Timer</option>
              <option value="login">Login Form</option>
            </select>
          </label>
        )}

        <Link
          href={`/components/${device}`}
          className="inline-flex h-9 w-full items-center justify-center rounded-xl bg-zinc-950 text-xs font-medium text-white hover:bg-zinc-800"
        >
          View {DEVICES.find((d) => d.id === device)?.label} Source
        </Link>
      </aside>
    </div>
  );
}
