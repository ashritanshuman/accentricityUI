"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialWithCarouselSliderComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialWithCarouselSliderComponent({
  title = "Testimonial with Carousel - Slider",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialWithCarouselSliderComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonial-with-carousel-slider"
      index={17}
      accentColor={accentColor}
      className={className}
    />
  );
}
