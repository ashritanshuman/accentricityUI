"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingPricingSectionWithToggleComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingPricingSectionWithToggleComponent({
  title = "Pricing Section with Toggle",
  label,
  accentColor,
  className,
}: PbPricingPricingSectionWithToggleComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="pricing-section-with-toggle"
      index={17}
      accentColor={accentColor}
      className={className}
    />
  );
}
