"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandTrustedCompaniesSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandTrustedCompaniesSectionComponent({
  title = "Trusted Companies Section",
  label,
  accentColor,
  className,
}: PbTrustedBrandTrustedCompaniesSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="trusted-companies-section"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
