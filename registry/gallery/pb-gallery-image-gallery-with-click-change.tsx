"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbGalleryImageGalleryWithClickChangeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbGalleryImageGalleryWithClickChangeComponent({
  title = "Image Gallery with Click Change",
  label,
  accentColor,
  className,
}: PbGalleryImageGalleryWithClickChangeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="gallery"
      styleKey="image-gallery-with-click-change"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
