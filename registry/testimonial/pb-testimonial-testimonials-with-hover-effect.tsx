"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialsWithHoverEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialsWithHoverEffectComponent({
  title = "Testimonials with Hover Effect",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialsWithHoverEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonials-with-hover-effect"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
