"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNewsletterNewsletterBannerDarkComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNewsletterNewsletterBannerDarkComponent({
  title = "Newsletter banner dark",
  label,
  accentColor,
  className,
}: PbNewsletterNewsletterBannerDarkComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="newsletter"
      styleKey="newsletter-banner-dark"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
