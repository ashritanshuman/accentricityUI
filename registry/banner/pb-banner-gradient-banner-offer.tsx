"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerGradientBannerOfferComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerGradientBannerOfferComponent({
  title = "Gradient Banner Offer",
  label,
  accentColor,
  className,
}: PbBannerGradientBannerOfferComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="gradient-banner-offer"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
