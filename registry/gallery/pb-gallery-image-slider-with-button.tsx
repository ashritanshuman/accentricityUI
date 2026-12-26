"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbGalleryImageSliderWithButtonComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbGalleryImageSliderWithButtonComponent({
  title = "Image Slider with Button",
  label,
  accentColor,
  className,
}: PbGalleryImageSliderWithButtonComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="gallery"
      styleKey="image-slider-with-button"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
