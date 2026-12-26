"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNewsletterExclusiveDealsSubscriptionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNewsletterExclusiveDealsSubscriptionComponent({
  title = "Exclusive Deals Subscription",
  label,
  accentColor,
  className,
}: PbNewsletterExclusiveDealsSubscriptionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="newsletter"
      styleKey="exclusive-deals-subscription"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
