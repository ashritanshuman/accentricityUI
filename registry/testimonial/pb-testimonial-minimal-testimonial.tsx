"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialMinimalTestimonialComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialMinimalTestimonialComponent({
  title = "Minimal Testimonial",
  label,
  accentColor,
  className,
}: PbTestimonialMinimalTestimonialComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="minimal-testimonial"
      index={27}
      accentColor={accentColor}
      className={className}
    />
  );
}
