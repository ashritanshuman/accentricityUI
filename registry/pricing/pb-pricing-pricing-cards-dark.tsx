"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingPricingCardsDarkComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingPricingCardsDarkComponent({
  title = "Pricing Cards Dark",
  label,
  accentColor,
  className,
}: PbPricingPricingCardsDarkComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="pricing-cards-dark"
      index={16}
      accentColor={accentColor}
      className={className}
    />
  );
}
