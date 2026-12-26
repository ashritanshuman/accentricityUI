"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaPromotionalBannerWithGradientBgComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaPromotionalBannerWithGradientBgComponent({
  title = "Promotional Banner with Gradient BG",
  label,
  accentColor,
  className,
}: PbCtaPromotionalBannerWithGradientBgComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="promotional-banner-with-gradient-bg"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
