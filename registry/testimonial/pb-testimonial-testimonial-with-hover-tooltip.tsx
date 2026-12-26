"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialWithHoverTooltipComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialWithHoverTooltipComponent({
  title = "Testimonial with Hover Tooltip",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialWithHoverTooltipComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonial-with-hover-tooltip"
      index={18}
      accentColor={accentColor}
      className={className}
    />
  );
}
