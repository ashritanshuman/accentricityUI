"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCarouselSectionsMinimalistImageCarouselWithNavigationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCarouselSectionsMinimalistImageCarouselWithNavigationComponent({
  title = "Minimalist Image Carousel With Navigation",
  label,
  accentColor,
  className,
}: PbCarouselSectionsMinimalistImageCarouselWithNavigationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="carousel-sections"
      styleKey="minimalist-image-carousel-with-navigation"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
