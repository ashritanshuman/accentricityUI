"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerDarkBannerComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerDarkBannerComponent({
  title = "Dark Banner",
  label,
  accentColor,
  className,
}: PbBannerDarkBannerComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="dark-banner"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
