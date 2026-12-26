"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFaqSectionsFaqAccordionCssOnlyComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFaqSectionsFaqAccordionCssOnlyComponent({
  title = "FAQ Accordion (CSS Only)",
  label,
  accentColor,
  className,
}: PbFaqSectionsFaqAccordionCssOnlyComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="faq-sections"
      styleKey="faq-accordion-css-only"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
