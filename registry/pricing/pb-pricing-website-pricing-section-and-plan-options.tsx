"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingWebsitePricingSectionAndPlanOptionsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingWebsitePricingSectionAndPlanOptionsComponent({
  title = "Website Pricing Section and Plan Options",
  label,
  accentColor,
  className,
}: PbPricingWebsitePricingSectionAndPlanOptionsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="website-pricing-section-and-plan-options"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
