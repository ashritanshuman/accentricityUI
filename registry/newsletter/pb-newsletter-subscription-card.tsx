"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNewsletterSubscriptionCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNewsletterSubscriptionCardComponent({
  title = "Subscription Card",
  label,
  accentColor,
  className,
}: PbNewsletterSubscriptionCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="newsletter"
      styleKey="subscription-card"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
