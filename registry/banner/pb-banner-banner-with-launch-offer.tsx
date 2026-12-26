"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerBannerWithLaunchOfferComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerBannerWithLaunchOfferComponent({
  title = "Banner with Launch Offer",
  label,
  accentColor,
  className,
}: PbBannerBannerWithLaunchOfferComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="banner-with-launch-offer"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
