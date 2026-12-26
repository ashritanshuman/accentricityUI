"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbGalleryImageGalleryWithHoveredContentComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbGalleryImageGalleryWithHoveredContentComponent({
  title = "Image Gallery with Hovered Content",
  label,
  accentColor,
  className,
}: PbGalleryImageGalleryWithHoveredContentComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="gallery"
      styleKey="image-gallery-with-hovered-content"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
