"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialCardWithRatingDateComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialCardWithRatingDateComponent({
  title = "Testimonial Card with Rating Date",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialCardWithRatingDateComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonial-card-with-rating-date"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
