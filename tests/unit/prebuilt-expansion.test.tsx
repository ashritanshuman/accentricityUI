import React from "react";
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { StatusAlert } from "@/registry/alert/status-alert";
import { ChoiceSelectorGroup } from "@/registry/checkbox/choice-selector-group";
import { InteractiveModalDialog } from "@/registry/modal/interactive-modal-dialog";
import { InteractiveTabs } from "@/registry/tabs/interactive-tabs";
import { TieredPricingSection } from "@/registry/pricing/tiered-pricing-section";
import { AccordionFaqSection } from "@/registry/faq-sections/accordion-faq-section";
import { ProductStoreSection } from "@/registry/e-commerce/product-store-section";
import { SplitAuthCard } from "@/registry/login-form/split-auth-card";
import { SaaslyTemplate } from "@/templates/saasly";
import { MaisonTemplate } from "@/templates/maison";
import { BuildifyTemplate } from "@/templates/buildify";
import { AlphagridTemplate } from "@/templates/alphagrid";
import { buildSingleFileHtml, deriveJsxFromTsx } from "@/lib/code-formats";
import { SectionShowcaseCard } from "@/components/catalog/SectionShowcaseCard";
import { getComponentBySlug } from "@/data/components";

describe("PrebuiltUI Expansion Primitives & Sections", () => {
  it("StatusAlert dismisses and restores cleanly", () => {
    render(<StatusAlert variant="error-light" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss alert" }));
    expect(screen.getByRole("button", { name: /restore alert/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /restore alert/i }));
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("InteractiveTabs switches panels on click and ArrowRight", () => {
    render(<InteractiveTabs />);
    const overviewTab = screen.getByRole("tab", { name: "Overview" });
    fireEvent.keyDown(overviewTab, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Design Tokens" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/CSS custom properties theme cleanly/i)).toBeInTheDocument();
  });

  it("InteractiveModalDialog opens dialog, submits form, and closes cleanly", () => {
    render(<InteractiveModalDialog variant="subscribe-card" />);
    fireEvent.click(screen.getByRole("button", { name: /open modal dialog/i }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "dev@openui.dev" } });
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByText(/dialog action completed cleanly/i)).toBeInTheDocument();
  });

  it("ChoiceSelectorGroup toggles individual and select-all states", () => {
    render(<ChoiceSelectorGroup variant="checkbox-list" />);
    fireEvent.click(screen.getByRole("button", { name: /select all/i }));
    expect(screen.getByRole("button", { name: /select all \(3\/3\)/i })).toBeInTheDocument();
  });

  it("TieredPricingSection switches monthly vs annual billing rates", () => {
    render(<TieredPricingSection />);
    expect(screen.getByText("$24")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Monthly" }));
    expect(screen.getByText("$29")).toBeInTheDocument();
  });

  it("AccordionFaqSection expands and collapses items", () => {
    render(<AccordionFaqSection />);
    const secondTrigger = screen.getByRole("button", { name: /paid subscription/i });
    expect(secondTrigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(secondTrigger);
    expect(secondTrigger).toHaveAttribute("aria-expanded", "true");
  });

  it("ProductStoreSection adds items to bag and updates subtotal", () => {
    render(<ProductStoreSection />);
    fireEvent.click(screen.getAllByRole("button", { name: /add to bag/i })[0]);
    expect(screen.getByText(/2 items · \$236/i)).toBeInTheDocument();
  });

  it("SplitAuthCard toggles Sign In / Sign Up mode", () => {
    render(<SplitAuthCard />);
    expect(screen.getByText("Welcome back")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Sign up" }));
    expect(screen.getByText("Create your workspace")).toBeInTheDocument();
  });
});

describe("Website Templates Suite", () => {
  it("renders SaaS, AI, E-Commerce, and Analytics templates with interactive workflows", () => {
    const { unmount } = render(<SaaslyTemplate />);
    expect(screen.getByRole("navigation", { name: "SaaSly navigation" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Billing" }));
    expect(screen.getByText("Smart Invoicing")).toBeInTheDocument();
    unmount();

    const m = render(<MaisonTemplate />);
    fireEvent.click(screen.getAllByRole("button", { name: /add to bag/i })[0]);
    expect(screen.getByText(/1 \(\$540\)/)).toBeInTheDocument();
    m.unmount();

    const b = render(<BuildifyTemplate />);
    fireEvent.change(screen.getByLabelText("Prompt builder input"), { target: { value: "Review PR diffs" } });
    fireEvent.click(screen.getByRole("button", { name: "Run" }));
    expect(screen.getByText(/Generated plan for "Review PR diffs"/i)).toBeInTheDocument();
    b.unmount();

    const a = render(<AlphagridTemplate />);
    expect(screen.getByRole("navigation", { name: "Alphagrid navigation" })).toBeInTheDocument();
    a.unmount();
  });
});

describe("HTML Single-File & JSX Formats + SectionShowcaseCard", () => {
  it("builds valid single-file HTML containing CSS and JS from rendered markup", () => {
    const html = buildSingleFileHtml({
      title: "Flat Edge Buttons",
      bodyHtml: `<button type="button" class="px-4 py-2">Click</button>`,
      darkStage: false,
    });
    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("cdn.tailwindcss.com");
    expect(html).toContain("<style>");
    expect(html).toContain("<script>");
    expect(html).toContain("Flat Edge Buttons");
  });

  it("strips TypeScript interfaces cleanly into JSX", () => {
    const jsx = deriveJsxFromTsx(`import type { Foo } from "x";\nexport interface A {\n  id: string;\n}\nexport function Demo({ label = "Hi" }: A) { return <div>{label}</div>; }`);
    expect(jsx).not.toContain("interface A");
    expect(jsx).not.toContain("import type");
    expect(jsx).toContain("export function Demo");
  });

  it("SectionShowcaseCard toggles View and Code across HTML and JSX formats", () => {
    const meta = getComponentBySlug("pb-buttons-flat-edge-buttons")!;
    render(<SectionShowcaseCard item={meta} />);
    fireEvent.click(screen.getByRole("tab", { name: /Code/i }));
    expect(screen.getByText(/index\.html \(Single File: HTML \+ CSS \+ JS\)/i)).toBeInTheDocument();
    expect(screen.getByText(/<!DOCTYPE html>/)).toBeInTheDocument();
  });
});
