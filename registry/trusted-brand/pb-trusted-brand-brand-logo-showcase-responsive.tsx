"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandBrandLogoShowcaseResponsiveComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandBrandLogoShowcaseResponsiveComponent({
  title = "Brand Logo Showcase Responsive",
  label,
  accentColor,
  className,
}: PbTrustedBrandBrandLogoShowcaseResponsiveComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="brand-logo-showcase-responsive"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
