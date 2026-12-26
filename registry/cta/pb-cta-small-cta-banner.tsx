"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaSmallCtaBannerComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaSmallCtaBannerComponent({
  title = "Small CTA Banner",
  label,
  accentColor,
  className,
}: PbCtaSmallCtaBannerComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="small-cta-banner"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
