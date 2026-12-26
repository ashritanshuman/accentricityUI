"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaCtaSectionGridGradientCallToActionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaCtaSectionGridGradientCallToActionComponent({
  title = "CTA Section - Grid Gradient Call to Action",
  label,
  accentColor,
  className,
}: PbCtaCtaSectionGridGradientCallToActionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="cta-section-grid-gradient-call-to-action"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
