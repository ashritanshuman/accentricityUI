"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialCustomerTestimonialGridWithLogoMarqueeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialCustomerTestimonialGridWithLogoMarqueeComponent({
  title = "Customer Testimonial Grid With Logo Marquee",
  label,
  accentColor,
  className,
}: PbTestimonialCustomerTestimonialGridWithLogoMarqueeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="customer-testimonial-grid-with-logo-marquee"
      index={26}
      accentColor={accentColor}
      className={className}
    />
  );
}
