"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbGalleryMarqueeImageGalleryWithHoverEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbGalleryMarqueeImageGalleryWithHoverEffectComponent({
  title = "Marquee Image Gallery with Hover Effect",
  label,
  accentColor,
  className,
}: PbGalleryMarqueeImageGalleryWithHoverEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="gallery"
      styleKey="marquee-image-gallery-with-hover-effect"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
