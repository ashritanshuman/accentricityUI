"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingSubscriptionPricingCardsWithBillingToggleComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingSubscriptionPricingCardsWithBillingToggleComponent({
  title = "Subscription Pricing Cards With Billing Toggle",
  label,
  accentColor,
  className,
}: PbPricingSubscriptionPricingCardsWithBillingToggleComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="subscription-pricing-cards-with-billing-toggle"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
