"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingHighlightedPricingCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingHighlightedPricingCardComponent({
  title = "Highlighted Pricing Card",
  label,
  accentColor,
  className,
}: PbPricingHighlightedPricingCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="highlighted-pricing-card"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
