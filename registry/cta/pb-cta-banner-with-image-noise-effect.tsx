"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaBannerWithImageNoiseEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaBannerWithImageNoiseEffectComponent({
  title = "Banner with Image Noise Effect",
  label,
  accentColor,
  className,
}: PbCtaBannerWithImageNoiseEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="banner-with-image-noise-effect"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
