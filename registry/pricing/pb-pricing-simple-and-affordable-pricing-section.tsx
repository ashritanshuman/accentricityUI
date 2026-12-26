"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingSimpleAndAffordablePricingSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingSimpleAndAffordablePricingSectionComponent({
  title = "Simple And Affordable Pricing Section",
  label,
  accentColor,
  className,
}: PbPricingSimpleAndAffordablePricingSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="simple-and-affordable-pricing-section"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
