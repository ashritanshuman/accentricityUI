"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialReviewCardWithBottomBorderComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialReviewCardWithBottomBorderComponent({
  title = "Review Card with Bottom Border",
  label,
  accentColor,
  className,
}: PbTestimonialReviewCardWithBottomBorderComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="review-card-with-bottom-border"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
