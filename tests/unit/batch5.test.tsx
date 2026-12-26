import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { COMPONENTS } from "@/data/components";
import { getRegisteredSlugs, getRegistryComponent, isComponentRegistered } from "@/lib/registry";
import { JournalWritingCard } from "@/registry/text/journal-writing";
import { WalletPassCard } from "@/registry/wallet/wallet-pass";
import { MuseumPlacardCard } from "@/registry/gallery/museum-placard";
import { ProgressRingCard } from "@/registry/others/progress-ring";
import { DateRangePicker } from "@/registry/calendar/date-range-picker";

const BATCH5_CATS = new Set([
  "audio",
  "calendar",
  "event",
  "files",
  "folder",
  "frames",
  "gallery",
  "others",
  "profile",
  "resources",
  "text",
  "travel",
  "underlines",
  "users",
  "wallet",
]);

describe("Batch 5: Remaining Catalog Components & Full 735 Registry", () => {
  it("registers all 735 out of 735 catalog components", () => {
    expect(getRegisteredSlugs()).toHaveLength(735);
    for (const c of COMPONENTS) {
      expect(isComponentRegistered(c.slug)).toBe(true);
    }
  });

  it("JournalWritingCard counts words live as the user types", () => {
    render(<JournalWritingCard />);
    const area = screen.getByLabelText("Journal entry");
    fireEvent.change(area, { target: { value: "Clean typography matters" } });
    expect(screen.getByText("3 words")).toBeInTheDocument();
  });

  it("WalletPassCard flips between front details and QR back", () => {
    render(<WalletPassCard />);
    expect(screen.getByText("Open UI Pass")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /flip wallet pass/i }));
    expect(screen.getByText("Tap to flip front")).toBeInTheDocument();
  });

  it("MuseumPlacardCard flips to show curator notes", () => {
    render(<MuseumPlacardCard />);
    expect(screen.getByText("Exhibition Label")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByText("Curator Notes")).toBeInTheDocument();
  });

  it("ProgressRingCard updates completion percentage on milestone click", () => {
    render(<ProgressRingCard />);
    expect(screen.getByText("67%")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Accessibility QA"));
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("DateRangePicker selects check-in and check-out dates", () => {
    render(<DateRangePicker />);
    fireEvent.click(screen.getByRole("button", { name: "5" }));
    expect(screen.getByText("Check-in: 5")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "9" }));
    expect(screen.getByText("Dec 5 – Dec 9")).toBeInTheDocument();
  });

  it("renders all 62 Batch 5 components without errors", async () => {
    const batch5 = COMPONENTS.filter((c) => BATCH5_CATS.has(c.category));
    expect(batch5).toHaveLength(62);
    for (const c of batch5) {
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
