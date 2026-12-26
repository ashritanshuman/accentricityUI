import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { COMPONENTS } from "@/data/components";
import { getRegistryComponent, isComponentRegistered } from "@/lib/registry";
import { GithubRepoCard } from "@/registry/socials/github-repo";
import { UsersSelectTable } from "@/registry/table/users-select-table";
import { TogglePricingCards } from "@/registry/pricing/toggle-pricing-cards";
import { OrdersTable } from "@/registry/table/orders-table";

describe("Batch 4: Socials, Tables, Loaders, Pricing (52 components)", () => {
  it("registers all 52 Batch 4 components", () => {
    const batch4 = COMPONENTS.filter((c) =>
      ["socials", "table", "loaders", "pricing"].includes(c.category),
    );
    expect(batch4).toHaveLength(52);
    for (const c of batch4) {
      expect(isComponentRegistered(c.slug)).toBe(true);
    }
  });

  it("GithubRepoCard toggles star count", () => {
    render(<GithubRepoCard initialStars={100} />);
    const btn = screen.getByRole("button");
    expect(btn).toHaveTextContent("100");
    fireEvent.click(btn);
    expect(btn).toHaveTextContent("101");
  });

  it("UsersSelectTable updates bulk selection count", () => {
    render(<UsersSelectTable />);
    expect(screen.getByText("1 selected")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Select all users"));
    expect(screen.getByText("3 selected")).toBeInTheDocument();
  });

  it("TogglePricingCards switches monthly and yearly prices", () => {
    render(<TogglePricingCards />);
    expect(screen.getByText("$15")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: /toggle annual billing/i }));
    expect(screen.getByText("$19")).toBeInTheDocument();
  });

  it("OrdersTable sorts by total", () => {
    render(<OrdersTable />);
    fireEvent.click(screen.getByRole("button", { name: /total/i }));
    const rows = screen.getAllByRole("row");
    expect(rows[1]).toHaveTextContent("$89.00");
  });

  it("renders all 21 Batch 4 components cleanly", async () => {
    const batch4 = COMPONENTS.filter((c) =>
      ["socials", "table", "loaders", "pricing"].includes(c.category),
    );
    for (const c of batch4) {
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
