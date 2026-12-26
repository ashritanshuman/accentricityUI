"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterFooterWithLogoLinksComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterFooterWithLogoLinksComponent({
  title = "Footer with Logo & Links",
  label,
  accentColor,
  className,
}: PbFooterFooterWithLogoLinksComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="footer-with-logo-links"
      index={20}
      accentColor={accentColor}
      className={className}
    />
  );
}
