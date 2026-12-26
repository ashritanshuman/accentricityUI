"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerBannerExploreButtonComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerBannerExploreButtonComponent({
  title = "Banner Explore Button",
  label,
  accentColor,
  className,
}: PbBannerBannerExploreButtonComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="banner-explore-button"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
