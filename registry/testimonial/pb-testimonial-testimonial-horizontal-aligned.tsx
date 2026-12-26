"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialHorizontalAlignedComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialHorizontalAlignedComponent({
  title = "Testimonial Horizontal Aligned",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialHorizontalAlignedComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonial-horizontal-aligned"
      index={25}
      accentColor={accentColor}
      className={className}
    />
  );
}
