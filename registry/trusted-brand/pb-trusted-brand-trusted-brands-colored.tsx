"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandTrustedBrandsColoredComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandTrustedBrandsColoredComponent({
  title = "Trusted Brands Colored",
  label,
  accentColor,
  className,
}: PbTrustedBrandTrustedBrandsColoredComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="trusted-brands-colored"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
