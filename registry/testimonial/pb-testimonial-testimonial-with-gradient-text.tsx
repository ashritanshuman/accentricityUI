"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialWithGradientTextComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialWithGradientTextComponent({
  title = "Testimonial with Gradient Text",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialWithGradientTextComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonial-with-gradient-text"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
