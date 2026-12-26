"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerGradientActionBannerComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerGradientActionBannerComponent({
  title = "Gradient Action Banner",
  label,
  accentColor,
  className,
}: PbBannerGradientActionBannerComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="gradient-action-banner"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
