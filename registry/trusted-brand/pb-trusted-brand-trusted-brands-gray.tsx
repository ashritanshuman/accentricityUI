"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandTrustedBrandsGrayComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandTrustedBrandsGrayComponent({
  title = "Trusted Brands Gray",
  label,
  accentColor,
  className,
}: PbTrustedBrandTrustedBrandsGrayComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="trusted-brands-gray"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
