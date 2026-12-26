"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialTestimonialOfStudentsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialTestimonialOfStudentsComponent({
  title = "Testimonial of Students",
  label,
  accentColor,
  className,
}: PbTestimonialTestimonialOfStudentsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="testimonial-of-students"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
