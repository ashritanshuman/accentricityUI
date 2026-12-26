"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerTemplatesLaunchBannerComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerTemplatesLaunchBannerComponent({
  title = "Templates Launch Banner",
  label,
  accentColor,
  className,
}: PbBannerTemplatesLaunchBannerComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="templates-launch-banner"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
