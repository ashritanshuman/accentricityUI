import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { COMPONENTS } from "@/data/components";
import { getRegistryComponent, isComponentRegistered } from "@/lib/registry";
import { IpodMockupCard } from "@/registry/mockups/ipod";
import { BrowserMockupCard } from "@/registry/mockups/browser";
import { PhoneMockupCard } from "@/registry/mockups/phone";

describe("Batch 3: Device Mockups, Gradients, and Patterns (38 components)", () => {
  it("registers all 38 Batch 3 components", () => {
    const batch3 = COMPONENTS.filter((c) =>
      ["mockups", "background-gradient", "background-pattern"].includes(c.category),
    );
    expect(batch3).toHaveLength(38);
    for (const c of batch3) {
      expect(isComponentRegistered(c.slug)).toBe(true);
    }
  });

  it("IpodMockupCard navigates menu and toggles playback", () => {
    render(<IpodMockupCard />);
    expect(screen.getByText("❚❚")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(screen.getByText("▶")).toBeInTheDocument();
  });

  it("BrowserMockupCard renders theme and custom URL", () => {
    render(<BrowserMockupCard theme="dark" urlText="https://example.dev" />);
    expect(screen.getByText("https://example.dev")).toBeInTheDocument();
    expect(screen.getByText(/dark Chrome/i)).toBeInTheDocument();
  });

  it("PhoneMockupCard toggles Dynamic Island and variant", () => {
    render(<PhoneMockupCard variant="cherry" showDynamicIsland={false} />);
    expect(screen.getByText("Hidden")).toBeInTheDocument();
    expect(screen.getByText("cherry")).toBeInTheDocument();
  });

  it("renders all 38 Batch 3 components without errors", async () => {
    const batch3 = COMPONENTS.filter((c) =>
      ["mockups", "background-gradient", "background-pattern"].includes(c.category),
    );
    for (const c of batch3) {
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
