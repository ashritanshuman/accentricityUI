"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialUserTestimonialsAndReviewSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialUserTestimonialsAndReviewSectionComponent({
  title = "User Testimonials and Review Section",
  label,
  accentColor,
  className,
}: PbTestimonialUserTestimonialsAndReviewSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="user-testimonials-and-review-section"
      index={19}
      accentColor={accentColor}
      className={className}
    />
  );
}
