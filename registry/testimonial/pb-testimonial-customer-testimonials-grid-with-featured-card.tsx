"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialCustomerTestimonialsGridWithFeaturedCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialCustomerTestimonialsGridWithFeaturedCardComponent({
  title = "Customer Testimonials Grid with Featured Card",
  label,
  accentColor,
  className,
}: PbTestimonialCustomerTestimonialsGridWithFeaturedCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="customer-testimonials-grid-with-featured-card"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
