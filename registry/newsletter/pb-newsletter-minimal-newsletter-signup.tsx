"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNewsletterMinimalNewsletterSignupComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNewsletterMinimalNewsletterSignupComponent({
  title = "Minimal Newsletter Signup",
  label,
  accentColor,
  className,
}: PbNewsletterMinimalNewsletterSignupComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="newsletter"
      styleKey="minimal-newsletter-signup"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
