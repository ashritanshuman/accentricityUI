"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandTrustedCompanySectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandTrustedCompanySectionComponent({
  title = "Trusted Company Section",
  label,
  accentColor,
  className,
}: PbTrustedBrandTrustedCompanySectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="trusted-company-section"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
