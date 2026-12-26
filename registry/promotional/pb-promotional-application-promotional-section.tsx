"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPromotionalApplicationPromotionalSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPromotionalApplicationPromotionalSectionComponent({
  title = "Application Promotional Section",
  label,
  accentColor,
  className,
}: PbPromotionalApplicationPromotionalSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="promotional"
      styleKey="application-promotional-section"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
