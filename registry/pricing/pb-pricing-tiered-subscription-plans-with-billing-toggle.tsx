"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingTieredSubscriptionPlansWithBillingToggleComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingTieredSubscriptionPlansWithBillingToggleComponent({
  title = "Tiered Subscription Plans With Billing Toggle",
  label,
  accentColor,
  className,
}: PbPricingTieredSubscriptionPlansWithBillingToggleComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="tiered-subscription-plans-with-billing-toggle"
      index={22}
      accentColor={accentColor}
      className={className}
    />
  );
}
