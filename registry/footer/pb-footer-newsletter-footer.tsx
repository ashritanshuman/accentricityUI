"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterNewsletterFooterComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterNewsletterFooterComponent({
  title = "Newsletter Footer",
  label,
  accentColor,
  className,
}: PbFooterNewsletterFooterComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="newsletter-footer"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
