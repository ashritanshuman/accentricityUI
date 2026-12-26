"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialSectionComponent({
  title = "Testimonial Section",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonial-section"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
