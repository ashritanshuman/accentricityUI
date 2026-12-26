"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialWithOuterBorderComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialWithOuterBorderComponent({
  title = "Testimonial with Outer Border",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialWithOuterBorderComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonial-with-outer-border"
      index={28}
      accentColor={accentColor}
      className={className}
    />
  );
}
