"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialModernCustomerTestimonialComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialModernCustomerTestimonialComponent({
  title = "Modern Customer Testimonial",
  label,
  accentColor,
  className,
}: PbTestimonialModernCustomerTestimonialComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="modern-customer-testimonial"
      index={23}
      accentColor={accentColor}
      className={className}
    />
  );
}
