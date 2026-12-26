"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFaqSectionsMinimalFaqAccordionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFaqSectionsMinimalFaqAccordionComponent({
  title = "Minimal FAQ Accordion",
  label,
  accentColor,
  className,
}: PbFaqSectionsMinimalFaqAccordionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="faq-sections"
      styleKey="minimal-faq-accordion"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
