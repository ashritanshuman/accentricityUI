"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCarouselSectionsResponsiveHorizontalImageCarouselSliderComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCarouselSectionsResponsiveHorizontalImageCarouselSliderComponent({
  title = "Responsive Horizontal Image Carousel Slider",
  label,
  accentColor,
  className,
}: PbCarouselSectionsResponsiveHorizontalImageCarouselSliderComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="carousel-sections"
      styleKey="responsive-horizontal-image-carousel-slider"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
