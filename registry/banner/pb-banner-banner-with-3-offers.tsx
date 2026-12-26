"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerBannerWith3OffersComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerBannerWith3OffersComponent({
  title = "Banner With 3 Offers",
  label,
  accentColor,
  className,
}: PbBannerBannerWith3OffersComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="banner-with-3-offers"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
