"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFaqSectionsCleanFaqSectionWithBorderComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFaqSectionsCleanFaqSectionWithBorderComponent({
  title = "Clean FAQ Section with Border",
  label,
  accentColor,
  className,
}: PbFaqSectionsCleanFaqSectionWithBorderComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="faq-sections"
      styleKey="clean-faq-section-with-border"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
