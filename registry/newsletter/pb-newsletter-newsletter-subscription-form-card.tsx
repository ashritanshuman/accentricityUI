"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNewsletterNewsletterSubscriptionFormCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNewsletterNewsletterSubscriptionFormCardComponent({
  title = "Newsletter Subscription Form Card",
  label,
  accentColor,
  className,
}: PbNewsletterNewsletterSubscriptionFormCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="newsletter"
      styleKey="newsletter-subscription-form-card"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
