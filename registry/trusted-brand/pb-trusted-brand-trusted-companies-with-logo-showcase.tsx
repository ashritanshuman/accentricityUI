"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandTrustedCompaniesWithLogoShowcaseComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandTrustedCompaniesWithLogoShowcaseComponent({
  title = "Trusted Companies with Logo Showcase",
  label,
  accentColor,
  className,
}: PbTrustedBrandTrustedCompaniesWithLogoShowcaseComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="trusted-companies-with-logo-showcase"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
