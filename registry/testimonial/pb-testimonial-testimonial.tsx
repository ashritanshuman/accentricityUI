"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialComponent({
  title = "Testimonial",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonial"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
