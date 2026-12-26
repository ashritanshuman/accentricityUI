"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandTrustedCompaniesSquareLogoComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandTrustedCompaniesSquareLogoComponent({
  title = "Trusted Companies Square Logo",
  label,
  accentColor,
  className,
}: PbTrustedBrandTrustedCompaniesSquareLogoComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="trusted-companies-square-logo"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
