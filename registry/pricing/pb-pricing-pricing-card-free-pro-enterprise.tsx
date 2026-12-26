"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingPricingCardFreeProEnterpriseComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingPricingCardFreeProEnterpriseComponent({
  title = "Pricing Card - Free, Pro, Enterprise",
  label,
  accentColor,
  className,
}: PbPricingPricingCardFreeProEnterpriseComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="pricing-card-free-pro-enterprise"
      index={20}
      accentColor={accentColor}
      className={className}
    />
  );
}
