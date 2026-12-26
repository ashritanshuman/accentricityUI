"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialMarqueeTestimonialsVerticalComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialMarqueeTestimonialsVerticalComponent({
  title = "Marquee Testimonials - Vertical",
  label,
  accentColor,
  className,
}: PbTestimonialMarqueeTestimonialsVerticalComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="marquee-testimonials-vertical"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
