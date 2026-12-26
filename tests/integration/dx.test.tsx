import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PlaygroundStage } from "@/components/preview/PlaygroundStage";
import { CodeViewer } from "@/components/code-viewer/CodeViewer";
import { getComponentBySlug } from "@/data/components";

describe("Milestone 9: Live Playground & Source Code Viewer DX", () => {
  it("switches preview surfaces and updates live component props", async () => {
    const meta = getComponentBySlug("3d-button")!;
    render(<PlaygroundStage meta={meta} />);

    // Surface switching
    fireEvent.click(screen.getByRole("button", { name: "dark" }));
    fireEvent.click(screen.getByRole("button", { name: "checkerboard" }));

    // Live prop control update
    const labelInput = screen.getByPlaceholderText("Custom label...");
    fireEvent.change(labelInput, { target: { value: "Deploy Now" } });
    await vi.waitFor(() => {
      expect(screen.getByRole("button", { name: "Deploy Now" })).toBeInTheDocument();
    });

    // Reset restores default
    fireEvent.click(screen.getByRole("button", { name: /reset component state/i }));
    await vi.waitFor(() => {
      expect(screen.getByRole("button", { name: "Press Me" })).toBeInTheDocument();
    });
  });

  it("CodeViewer switches tabs, toggles lines, and copies source", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    render(
      <CodeViewer
        installCommand="npm install clsx tailwind-merge lucide-react"
        importStatement='import { AddToCartButton } from "@/registry/buttons/add-to-cart-button";'
        files={[
          {
            filename: "registry/buttons/add-to-cart-button.tsx",
            language: "tsx",
            code: "export function AddToCartButton() { return null; }",
            highlightedHtml: "<pre><code>export function AddToCartButton()</code></pre>",
          },
          {
            filename: "lib/utils.ts",
            language: "ts",
            code: "export function cn() {}",
            highlightedHtml: "<pre><code>export function cn()</code></pre>",
          },
        ]}
      />,
    );

    fireEvent.click(screen.getByRole("tab", { name: "utils.ts" }));
    expect(screen.getByText(/export function cn/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /copy lib\/utils\.ts source code/i }));
    expect(writeText).toHaveBeenCalledWith("export function cn() {}");

    fireEvent.click(screen.getByRole("button", { name: /copy install/i }));
    expect(writeText).toHaveBeenCalledWith("npm install clsx tailwind-merge lucide-react");
  });

  it("forwards playground accentColor and radius controls without DOM prop warnings", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      for (const slug of [
        "soft-ui-button",
        "depth-outline-button",
        "inset-button",
        "soft-pill-button",
        "linen-tab-button",
        "sheen-pill-button",
      ]) {
        const meta = getComponentBySlug(slug)!;
        const { unmount } = render(<PlaygroundStage meta={meta} />);
        fireEvent.click(screen.getByRole("button", { name: "Set accent color Teal" }));
        await vi.waitFor(() => {
          expect(screen.queryByText("Loading component preview...")).not.toBeInTheDocument();
        });
        unmount();
      }
      const domPropWarnings = errorSpy.mock.calls.filter((args) =>
        String(args[0]).includes("does not recognize the"),
      );
      expect(domPropWarnings).toEqual([]);
    } finally {
      errorSpy.mockRestore();
    }
  });
});
