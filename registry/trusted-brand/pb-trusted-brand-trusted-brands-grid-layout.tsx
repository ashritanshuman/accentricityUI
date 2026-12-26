"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandTrustedBrandsGridLayoutComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandTrustedBrandsGridLayoutComponent({
  title = "Trusted Brands Grid Layout",
  label,
  accentColor,
  className,
}: PbTrustedBrandTrustedBrandsGridLayoutComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="trusted-brands-grid-layout"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
