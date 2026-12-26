"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPromotionalGradientBannerPromotionalComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPromotionalGradientBannerPromotionalComponent({
  title = "Gradient Banner Promotional",
  label,
  accentColor,
  className,
}: PbPromotionalGradientBannerPromotionalComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="promotional"
      styleKey="gradient-banner-promotional"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
