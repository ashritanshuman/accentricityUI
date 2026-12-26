"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingModernPricingCardSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingModernPricingCardSectionComponent({
  title = "Modern Pricing Card Section",
  label,
  accentColor,
  className,
}: PbPricingModernPricingCardSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="modern-pricing-card-section"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
