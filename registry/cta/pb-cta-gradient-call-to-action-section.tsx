"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaGradientCallToActionSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaGradientCallToActionSectionComponent({
  title = "Gradient Call to Action Section",
  label,
  accentColor,
  className,
}: PbCtaGradientCallToActionSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="gradient-call-to-action-section"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
