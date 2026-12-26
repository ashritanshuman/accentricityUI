"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbGalleryImageGalleryWithHoverExpandEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbGalleryImageGalleryWithHoverExpandEffectComponent({
  title = "Image Gallery with Hover Expand Effect",
  label,
  accentColor,
  className,
}: PbGalleryImageGalleryWithHoverExpandEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="gallery"
      styleKey="image-gallery-with-hover-expand-effect"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
