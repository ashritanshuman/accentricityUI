"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFaqSectionsFaqSectionWithImageComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFaqSectionsFaqSectionWithImageComponent({
  title = "FAQ Section with Image",
  label,
  accentColor,
  className,
}: PbFaqSectionsFaqSectionWithImageComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="faq-sections"
      styleKey="faq-section-with-image"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
