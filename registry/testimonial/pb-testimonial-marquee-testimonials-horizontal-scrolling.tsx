"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialMarqueeTestimonialsHorizontalScrollingComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialMarqueeTestimonialsHorizontalScrollingComponent({
  title = "Marquee Testimonials (Horizontal Scrolling)",
  label,
  accentColor,
  className,
}: PbTestimonialMarqueeTestimonialsHorizontalScrollingComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="marquee-testimonials-horizontal-scrolling"
      index={24}
      accentColor={accentColor}
      className={className}
    />
  );
}
