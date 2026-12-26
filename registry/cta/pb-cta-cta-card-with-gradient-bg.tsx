"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaCtaCardWithGradientBgComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaCtaCardWithGradientBgComponent({
  title = "CTA Card with Gradient BG",
  label,
  accentColor,
  className,
}: PbCtaCtaCardWithGradientBgComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="cta-card-with-gradient-bg"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
