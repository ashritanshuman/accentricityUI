"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialCustomerStoriesTestimonialsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialCustomerStoriesTestimonialsComponent({
  title = "Customer Stories Testimonials",
  label,
  accentColor,
  className,
}: PbTestimonialCustomerStoriesTestimonialsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="customer-stories-testimonials"
      index={22}
      accentColor={accentColor}
      className={className}
    />
  );
}
