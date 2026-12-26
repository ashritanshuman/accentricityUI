"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialInteractiveCustomerTestimonialCarouselSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialInteractiveCustomerTestimonialCarouselSectionComponent({
  title = "Interactive Customer Testimonial Carousel Section",
  label,
  accentColor,
  className,
}: PbTestimonialInteractiveCustomerTestimonialCarouselSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="interactive-customer-testimonial-carousel-section"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
