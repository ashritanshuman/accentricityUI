"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialReviewRatingCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialReviewRatingCardComponent({
  title = "Review Rating Card",
  label,
  accentColor,
  className,
}: PbTestimonialReviewRatingCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="review-rating-card"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
