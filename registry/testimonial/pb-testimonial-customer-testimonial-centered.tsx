"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialCustomerTestimonialCenteredComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialCustomerTestimonialCenteredComponent({
  title = "Customer Testimonial Centered",
  label,
  accentColor,
  className,
}: PbTestimonialCustomerTestimonialCenteredComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="customer-testimonial-centered"
      index={16}
      accentColor={accentColor}
      className={className}
    />
  );
}
