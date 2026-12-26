"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingMinimalSaasPricingTableComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingMinimalSaasPricingTableComponent({
  title = "Minimal SaaS Pricing Table",
  label,
  accentColor,
  className,
}: PbPricingMinimalSaasPricingTableComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="minimal-saas-pricing-table"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
