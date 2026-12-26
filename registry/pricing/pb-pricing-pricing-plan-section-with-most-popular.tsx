"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingPricingPlanSectionWithMostPopularComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingPricingPlanSectionWithMostPopularComponent({
  title = "Pricing Plan Section with Most Popular",
  label,
  accentColor,
  className,
}: PbPricingPricingPlanSectionWithMostPopularComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="pricing-plan-section-with-most-popular"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
