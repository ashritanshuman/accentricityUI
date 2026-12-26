"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialWithBentoGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialWithBentoGridComponent({
  title = "Testimonial with Bento Grid",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialWithBentoGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonial-with-bento-grid"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
