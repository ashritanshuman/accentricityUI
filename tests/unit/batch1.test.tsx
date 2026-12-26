import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { COMPONENTS } from "@/data/components";
import { getRegistryComponent, isComponentRegistered } from "@/lib/registry";
import { AddToCartButton } from "@/registry/buttons/add-to-cart-button";
import { ThreeDButton } from "@/registry/buttons/3d-button";
import { ThreeDIconButton } from "@/registry/buttons/3d-icon-button";
import { QuantityStepperButton } from "@/registry/buttons/quantity-stepper-button";
import { LikeButton } from "@/registry/buttons/like-button";
import { OtpBoxedInput } from "@/registry/otp/otp-boxed-input";
import { LoginForm } from "@/registry/forms/login-form";

describe("Batch 1: Buttons, Inputs, OTP, and Forms (102 components)", () => {
  it("registers all 102 Batch 1 components in lib/registry", () => {
    const batch1 = COMPONENTS.filter((c) =>
      ["buttons", "inputs", "otp", "forms"].includes(c.category),
    );
    expect(batch1).toHaveLength(102);
    for (const c of batch1) {
      expect(isComponentRegistered(c.slug)).toBe(true);
    }
  });

  it("AddToCartButton transitions idle -> loading -> added -> idle", () => {
    vi.useFakeTimers();
    render(<AddToCartButton loadingMs={500} resetMs={500} />);
    const btn = screen.getByRole("button", { name: /add to cart/i });
    expect(btn).toHaveAttribute("data-phase", "idle");

    fireEvent.click(btn);
    expect(btn).toHaveAttribute("data-phase", "loading");
    expect(btn).toBeDisabled();

    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(btn).toHaveAttribute("data-phase", "added");

    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(btn).toHaveAttribute("data-phase", "idle");
    expect(btn).not.toBeDisabled();
    vi.useRealTimers();
  });

  it("defaults Tactile 3D, Tactile 3D Icon, and Add to Cart to amber (#d97706)", () => {
    const { container } = render(
      <>
        <ThreeDButton />
        <ThreeDIconButton />
        <AddToCartButton />
      </>,
    );
    const buttons = container.querySelectorAll("button");
    expect(buttons).toHaveLength(3);
    for (const btn of buttons) {
      expect(btn.style.backgroundColor).toBe("rgb(217, 119, 6)");
    }
  });

  it("QuantityStepperButton clamps within min/max bounds", () => {
    render(<QuantityStepperButton initialValue={1} min={1} max={2} />);
    const dec = screen.getByRole("button", { name: /decrease quantity/i });
    const inc = screen.getByRole("button", { name: /increase quantity/i });
    expect(dec).toBeDisabled();
    fireEvent.click(inc);
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(inc).toBeDisabled();
  });

  it("LikeButton toggles pressed state and count", () => {
    render(<LikeButton initialCount={10} />);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("11")).toBeInTheDocument();
  });

  it("OtpBoxedInput handles paste across all cells", () => {
    const onComplete = vi.fn();
    render(<OtpBoxedInput length={6} onComplete={onComplete} />);
    const first = screen.getByLabelText("Digit 1");
    fireEvent.paste(first, {
      clipboardData: { getData: () => "123456" },
    });
    expect(onComplete).toHaveBeenCalledWith("123456");
    expect(screen.getByText(/Code captured: 123456/)).toBeInTheDocument();
  });

  it("LoginForm validates invalid input and submits valid credentials", () => {
    vi.useFakeTimers();
    render(<LoginForm />);
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/valid email/i);

    fireEvent.change(screen.getByPlaceholderText("you@domain.com"), {
      target: { value: "dev@openui.dev" },
    });
    fireEvent.change(screen.getByPlaceholderText("••••••••"), {
      target: { value: "supersecret" },
    });
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText("Signed in")).toBeInTheDocument();
    vi.useRealTimers();
  });

  it("renders every one of the 43 Batch 1 components cleanly", async () => {
    const batch1 = COMPONENTS.filter((c) =>
      ["buttons", "inputs", "otp", "forms"].includes(c.category),
    );
    await Promise.all(
      batch1.map(async (c) => {
        const Comp = getRegistryComponent(c.slug);
        expect(Comp).not.toBeNull();
        await act(async () => {
          render(
            <React.Suspense fallback={<div>loading</div>}>
              {Comp ? <Comp /> : null}
            </React.Suspense>,
          );
          await new Promise((r) => setTimeout(r, 10));
        });
      }),
    );
  }, 20000);
});
