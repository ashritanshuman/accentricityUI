"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFaqSectionsCleanFaqAccordionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFaqSectionsCleanFaqAccordionComponent({
  title = "Clean FAQ Accordion",
  label,
  accentColor,
  className,
}: PbFaqSectionsCleanFaqAccordionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="faq-sections"
      styleKey="clean-faq-accordion"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
