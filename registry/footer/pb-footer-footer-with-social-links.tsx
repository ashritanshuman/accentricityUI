"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterFooterWithSocialLinksComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterFooterWithSocialLinksComponent({
  title = "Footer with Social Links",
  label,
  accentColor,
  className,
}: PbFooterFooterWithSocialLinksComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="footer-with-social-links"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
