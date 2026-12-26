"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFaqSectionsFaqSectionTwoColumnComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFaqSectionsFaqSectionTwoColumnComponent({
  title = "FAQ Section - Two Column",
  label,
  accentColor,
  className,
}: PbFaqSectionsFaqSectionTwoColumnComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="faq-sections"
      styleKey="faq-section-two-column"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
