"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerDarkActionBannerComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerDarkActionBannerComponent({
  title = "Dark Action Banner",
  label,
  accentColor,
  className,
}: PbBannerDarkActionBannerComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="dark-action-banner"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
