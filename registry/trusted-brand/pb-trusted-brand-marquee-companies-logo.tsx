"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandMarqueeCompaniesLogoComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandMarqueeCompaniesLogoComponent({
  title = "Marquee Companies Logo",
  label,
  accentColor,
  className,
}: PbTrustedBrandMarqueeCompaniesLogoComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="marquee-companies-logo"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
