"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerLimitedTimeSaleCountdownBannerComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerLimitedTimeSaleCountdownBannerComponent({
  title = "Limited Time Sale Countdown Banner",
  label,
  accentColor,
  className,
}: PbBannerLimitedTimeSaleCountdownBannerComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="limited-time-sale-countdown-banner"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
