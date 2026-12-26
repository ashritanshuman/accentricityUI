"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCarouselSectionsInteractiveAvatarImageCarouselSliderComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCarouselSectionsInteractiveAvatarImageCarouselSliderComponent({
  title = "Interactive Avatar Image Carousel Slider",
  label,
  accentColor,
  className,
}: PbCarouselSectionsInteractiveAvatarImageCarouselSliderComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="carousel-sections"
      styleKey="interactive-avatar-image-carousel-slider"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
