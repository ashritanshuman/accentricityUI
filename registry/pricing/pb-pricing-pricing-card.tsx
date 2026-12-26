"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingPricingCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingPricingCardComponent({
  title = "Pricing Card",
  label,
  accentColor,
  className,
}: PbPricingPricingCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="pricing-card"
      index={23}
      accentColor={accentColor}
      className={className}
    />
  );
}
