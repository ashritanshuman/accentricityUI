"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandBrandLogoBorderedShowcaseResponsiveComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandBrandLogoBorderedShowcaseResponsiveComponent({
  title = "Brand Logo Bordered Showcase Responsive",
  label,
  accentColor,
  className,
}: PbTrustedBrandBrandLogoBorderedShowcaseResponsiveComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="brand-logo-bordered-showcase-responsive"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
