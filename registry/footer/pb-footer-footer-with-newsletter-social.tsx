"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterFooterWithNewsletterSocialComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterFooterWithNewsletterSocialComponent({
  title = "Footer with Newsletter & Social",
  label,
  accentColor,
  className,
}: PbFooterFooterWithNewsletterSocialComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="footer-with-newsletter-social"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
