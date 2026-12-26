"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaCtaSectionWithGradientBgComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaCtaSectionWithGradientBgComponent({
  title = "CTA Section with Gradient BG",
  label,
  accentColor,
  className,
}: PbCtaCtaSectionWithGradientBgComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="cta-section-with-gradient-bg"
      index={18}
      accentColor={accentColor}
      className={className}
    />
  );
}
