"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialsSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialsSectionComponent({
  title = "Testimonials Section",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialsSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonials-section"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
