"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbGalleryImageSliderWithIndicatorsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbGalleryImageSliderWithIndicatorsComponent({
  title = "Image Slider with Indicators",
  label,
  accentColor,
  className,
}: PbGalleryImageSliderWithIndicatorsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="gallery"
      styleKey="image-slider-with-indicators"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
