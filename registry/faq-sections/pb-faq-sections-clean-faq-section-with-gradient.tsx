"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFaqSectionsCleanFaqSectionWithGradientComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFaqSectionsCleanFaqSectionWithGradientComponent({
  title = "Clean FAQ Section with Gradient",
  label,
  accentColor,
  className,
}: PbFaqSectionsCleanFaqSectionWithGradientComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="faq-sections"
      styleKey="clean-faq-section-with-gradient"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
