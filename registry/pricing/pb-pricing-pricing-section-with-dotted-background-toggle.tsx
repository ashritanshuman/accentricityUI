"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingPricingSectionWithDottedBackgroundToggleComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingPricingSectionWithDottedBackgroundToggleComponent({
  title = "Pricing Section with Dotted Background & Toggle",
  label,
  accentColor,
  className,
}: PbPricingPricingSectionWithDottedBackgroundToggleComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="pricing-section-with-dotted-background-toggle"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
