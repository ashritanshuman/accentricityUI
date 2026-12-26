"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeExclusiveOfferBadgeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeExclusiveOfferBadgeComponent({
  title = "Exclusive Offer Badge",
  label,
  accentColor,
  className,
}: PbBadgeExclusiveOfferBadgeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="exclusive-offer-badge"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
