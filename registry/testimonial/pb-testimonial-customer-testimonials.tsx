"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialCustomerTestimonialsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialCustomerTestimonialsComponent({
  title = "Customer Testimonials",
  label,
  accentColor,
  className,
}: PbTestimonialCustomerTestimonialsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="customer-testimonials"
      index={20}
      accentColor={accentColor}
      className={className}
    />
  );
}
