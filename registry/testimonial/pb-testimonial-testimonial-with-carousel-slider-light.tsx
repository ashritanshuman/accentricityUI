"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialWithCarouselSliderLightComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialWithCarouselSliderLightComponent({
  title = "Testimonial with Carousel - Slider (Light)",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialWithCarouselSliderLightComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonial-with-carousel-slider-light"
      index={21}
      accentColor={accentColor}
      className={className}
    />
  );
}
