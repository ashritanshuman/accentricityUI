import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { COMPONENTS } from "@/data/components";
import { getRegistryComponent, isComponentRegistered } from "@/lib/registry";
import { BluetoothFaceWidget } from "@/registry/widgets/bluetooth-face";
import { HydrationWidget } from "@/registry/widgets/hydration";
import { IncomingCallNotification } from "@/registry/notifications/incoming-call-notification";
import { WorkspaceSwitcher } from "@/registry/dropdowns/workspace-switcher";
import { MinimalAgendaWidget } from "@/registry/widgets/minimal-agenda";

describe("Batch 2: Widgets, Docks, Notifications, Dropdowns (55 components)", () => {
  it("registers all 55 Batch 2 components", () => {
    const batch2 = COMPONENTS.filter((c) =>
      ["widgets", "docks", "notifications", "dropdowns"].includes(c.category),
    );
    expect(batch2).toHaveLength(55);
    for (const c of batch2) {
      expect(isComponentRegistered(c.slug)).toBe(true);
    }
  });

  it("BluetoothFaceWidget toggles aria-pressed state", () => {
    render(<BluetoothFaceWidget defaultOn={true} />);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "false");
  });

  it("HydrationWidget increments glass count on tap", () => {
    render(<HydrationWidget initialGlasses={4} goal={8} />);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByText("5/8")).toBeInTheDocument();
  });

  it("IncomingCallNotification switches to Connected on Accept", () => {
    render(<IncomingCallNotification />);
    fireEvent.click(screen.getByRole("button", { name: /accept call/i }));
    expect(screen.getByText("Connected")).toBeInTheDocument();
  });

  it("WorkspaceSwitcher selects a different workspace", () => {
    render(<WorkspaceSwitcher />);
    fireEvent.click(screen.getByRole("button"));
    fireEvent.click(screen.getByText("Marketing Web"));
    expect(screen.getByText("Marketing Web")).toBeInTheDocument();
  });

  it("MinimalAgendaWidget toggles task completion", () => {
    render(<MinimalAgendaWidget />);
    const row = screen.getByText("Publish UI changelog");
    fireEvent.click(row);
    expect(row).toHaveClass("line-through");
  });

  it("renders all 51 Batch 2 components without errors", async () => {
    const batch2 = COMPONENTS.filter((c) =>
      ["widgets", "docks", "notifications", "dropdowns"].includes(c.category),
    );
    for (const c of batch2) {
      const Comp = getRegistryComponent(c.slug);
      expect(Comp).not.toBeNull();
      await act(async () => {
        render(
          <React.Suspense fallback={<div>loading</div>}>
            {Comp ? <Comp /> : null}
          </React.Suspense>,
        );
        await new Promise((r) => setTimeout(r, 5));
      });
    }
  }, 20000);
});
