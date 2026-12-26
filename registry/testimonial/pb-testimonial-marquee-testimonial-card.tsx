"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialMarqueeTestimonialCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialMarqueeTestimonialCardComponent({
  title = "Marquee Testimonial Card",
  label,
  accentColor,
  className,
}: PbTestimonialMarqueeTestimonialCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="marquee-testimonial-card"
      index={29}
      accentColor={accentColor}
      className={className}
    />
  );
}
