"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingUpgradePricingModalComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingUpgradePricingModalComponent({
  title = "Upgrade Pricing Modal",
  label,
  accentColor,
  className,
}: PbPricingUpgradePricingModalComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="upgrade-pricing-modal"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
