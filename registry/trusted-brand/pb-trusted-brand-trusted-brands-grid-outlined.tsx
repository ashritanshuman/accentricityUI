"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandTrustedBrandsGridOutlinedComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandTrustedBrandsGridOutlinedComponent({
  title = "Trusted Brands Grid Outlined",
  label,
  accentColor,
  className,
}: PbTrustedBrandTrustedBrandsGridOutlinedComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="trusted-brands-grid-outlined"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
