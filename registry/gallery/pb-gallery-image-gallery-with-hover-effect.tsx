"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbGalleryImageGalleryWithHoverEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbGalleryImageGalleryWithHoverEffectComponent({
  title = "Image Gallery with Hover Effect",
  label,
  accentColor,
  className,
}: PbGalleryImageGalleryWithHoverEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="gallery"
      styleKey="image-gallery-with-hover-effect"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
