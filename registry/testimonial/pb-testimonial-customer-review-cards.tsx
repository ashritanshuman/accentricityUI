"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialCustomerReviewCardsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialCustomerReviewCardsComponent({
  title = "Customer Review Cards",
  label,
  accentColor,
  className,
}: PbTestimonialCustomerReviewCardsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="customer-review-cards"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
