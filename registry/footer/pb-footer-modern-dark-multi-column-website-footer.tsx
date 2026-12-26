"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterModernDarkMultiColumnWebsiteFooterComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterModernDarkMultiColumnWebsiteFooterComponent({
  title = "Modern Dark Multi Column Website Footer",
  label,
  accentColor,
  className,
}: PbFooterModernDarkMultiColumnWebsiteFooterComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="modern-dark-multi-column-website-footer"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
