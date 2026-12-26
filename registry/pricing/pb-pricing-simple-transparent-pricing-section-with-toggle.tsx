"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingSimpleTransparentPricingSectionWithToggleComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingSimpleTransparentPricingSectionWithToggleComponent({
  title = "Simple Transparent Pricing Section With Toggle",
  label,
  accentColor,
  className,
}: PbPricingSimpleTransparentPricingSectionWithToggleComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="simple-transparent-pricing-section-with-toggle"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
