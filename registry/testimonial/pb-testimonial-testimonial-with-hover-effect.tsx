"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialWithHoverEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialWithHoverEffectComponent({
  title = "Testimonial with Hover Effect",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialWithHoverEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonial-with-hover-effect"
      index={30}
      accentColor={accentColor}
      className={className}
    />
  );
}
