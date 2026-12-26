"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerBannerWithNewTagComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerBannerWithNewTagComponent({
  title = "Banner with New Tag",
  label,
  accentColor,
  className,
}: PbBannerBannerWithNewTagComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="banner-with-new-tag"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
