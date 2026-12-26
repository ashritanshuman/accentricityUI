"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingGradientPricingCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingGradientPricingCardComponent({
  title = "Gradient Pricing Card",
  label,
  accentColor,
  className,
}: PbPricingGradientPricingCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="gradient-pricing-card"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
