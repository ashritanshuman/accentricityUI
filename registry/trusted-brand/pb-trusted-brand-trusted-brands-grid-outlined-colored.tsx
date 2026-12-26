"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandTrustedBrandsGridOutlinedColoredComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandTrustedBrandsGridOutlinedColoredComponent({
  title = "Trusted Brands Grid Outlined Colored",
  label,
  accentColor,
  className,
}: PbTrustedBrandTrustedBrandsGridOutlinedColoredComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="trusted-brands-grid-outlined-colored"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
