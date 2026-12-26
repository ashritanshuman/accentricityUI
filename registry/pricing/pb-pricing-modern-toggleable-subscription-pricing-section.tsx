"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingModernToggleableSubscriptionPricingSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingModernToggleableSubscriptionPricingSectionComponent({
  title = "Modern Toggleable Subscription Pricing Section",
  label,
  accentColor,
  className,
}: PbPricingModernToggleableSubscriptionPricingSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="modern-toggleable-subscription-pricing-section"
      index={19}
      accentColor={accentColor}
      className={className}
    />
  );
}
