"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerPromotionalFinancingOfferBannerComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerPromotionalFinancingOfferBannerComponent({
  title = "Promotional Financing Offer Banner",
  label,
  accentColor,
  className,
}: PbBannerPromotionalFinancingOfferBannerComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="promotional-financing-offer-banner"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
