"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingPricingSectionTieredSubscriptionPlansComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingPricingSectionTieredSubscriptionPlansComponent({
  title = "Pricing Section \u2013 Tiered Subscription Plans",
  label,
  accentColor,
  className,
}: PbPricingPricingSectionTieredSubscriptionPlansComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="pricing-section-tiered-subscription-plans"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
