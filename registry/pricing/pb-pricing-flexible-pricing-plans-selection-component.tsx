"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingFlexiblePricingPlansSelectionComponentComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingFlexiblePricingPlansSelectionComponentComponent({
  title = "Flexible Pricing Plans Selection Component",
  label,
  accentColor,
  className,
}: PbPricingFlexiblePricingPlansSelectionComponentComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="flexible-pricing-plans-selection-component"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
