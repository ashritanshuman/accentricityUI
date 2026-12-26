"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFaqSectionsModernFaqAccordionSectionWithContactCalloutComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFaqSectionsModernFaqAccordionSectionWithContactCalloutComponent({
  title = "Modern FAQ Accordion Section with Contact Callout",
  label,
  accentColor,
  className,
}: PbFaqSectionsModernFaqAccordionSectionWithContactCalloutComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="faq-sections"
      styleKey="modern-faq-accordion-section-with-contact-callout"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
