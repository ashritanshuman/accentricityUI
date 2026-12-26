"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingPricingCardWithToggleSwitchComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingPricingCardWithToggleSwitchComponent({
  title = "Pricing Card with Toggle Switch",
  label,
  accentColor,
  className,
}: PbPricingPricingCardWithToggleSwitchComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="pricing-card-with-toggle-switch"
      index={21}
      accentColor={accentColor}
      className={className}
    />
  );
}
