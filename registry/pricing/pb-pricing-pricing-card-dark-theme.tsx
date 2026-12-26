"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingPricingCardDarkThemeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingPricingCardDarkThemeComponent({
  title = "Pricing Card Dark theme",
  label,
  accentColor,
  className,
}: PbPricingPricingCardDarkThemeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="pricing-card-dark-theme"
      index={18}
      accentColor={accentColor}
      className={className}
    />
  );
}
