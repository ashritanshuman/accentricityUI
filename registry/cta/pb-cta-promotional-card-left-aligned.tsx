"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaPromotionalCardLeftAlignedComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaPromotionalCardLeftAlignedComponent({
  title = "Promotional Card Left Aligned",
  label,
  accentColor,
  className,
}: PbCtaPromotionalCardLeftAlignedComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="promotional-card-left-aligned"
      index={17}
      accentColor={accentColor}
      className={className}
    />
  );
}
