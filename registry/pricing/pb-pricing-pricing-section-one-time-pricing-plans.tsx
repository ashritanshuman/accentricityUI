"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingPricingSectionOneTimePricingPlansComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingPricingSectionOneTimePricingPlansComponent({
  title = "Pricing Section \u2013 One-Time Pricing Plans",
  label,
  accentColor,
  className,
}: PbPricingPricingSectionOneTimePricingPlansComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="pricing-section-one-time-pricing-plans"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
