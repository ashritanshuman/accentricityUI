"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbGalleryImageGridGalleryComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbGalleryImageGridGalleryComponent({
  title = "Image Grid Gallery",
  label,
  accentColor,
  className,
}: PbGalleryImageGridGalleryComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="gallery"
      styleKey="image-grid-gallery"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
