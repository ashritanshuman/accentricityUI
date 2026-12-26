"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTestimonialHappyClientsSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTestimonialHappyClientsSectionComponent({
  title = "Happy Clients Section",
  label,
  accentColor,
  className,
}: PbTestimonialHappyClientsSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="testimonial"
      styleKey="happy-clients-section"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
