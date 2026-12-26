"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerBannerComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerBannerComponent({
  title = "Banner",
  label,
  accentColor,
  className,
}: PbBannerBannerComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="banner"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
