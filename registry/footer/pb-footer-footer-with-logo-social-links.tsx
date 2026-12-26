"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterFooterWithLogoSocialLinksComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterFooterWithLogoSocialLinksComponent({
  title = "Footer with Logo & Social Links",
  label,
  accentColor,
  className,
}: PbFooterFooterWithLogoSocialLinksComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="footer-with-logo-social-links"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
