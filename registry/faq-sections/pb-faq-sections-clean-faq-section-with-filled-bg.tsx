"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFaqSectionsCleanFaqSectionWithFilledBgComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFaqSectionsCleanFaqSectionWithFilledBgComponent({
  title = "Clean FAQ Section with Filled BG",
  label,
  accentColor,
  className,
}: PbFaqSectionsCleanFaqSectionWithFilledBgComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="faq-sections"
      styleKey="clean-faq-section-with-filled-bg"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
