"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFaqSectionsFaqSectionCenterAlignedComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFaqSectionsFaqSectionCenterAlignedComponent({
  title = "FAQ Section Center Aligned",
  label,
  accentColor,
  className,
}: PbFaqSectionsFaqSectionCenterAlignedComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="faq-sections"
      styleKey="faq-section-center-aligned"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
