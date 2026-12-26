"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterFooterWithSocialLinksIconComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterFooterWithSocialLinksIconComponent({
  title = "Footer with Social Links Icon",
  label,
  accentColor,
  className,
}: PbFooterFooterWithSocialLinksIconComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="footer-with-social-links-icon"
      index={21}
      accentColor={accentColor}
      className={className}
    />
  );
}
