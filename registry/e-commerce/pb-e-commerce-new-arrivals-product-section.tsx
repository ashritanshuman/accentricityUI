"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbECommerceNewArrivalsProductSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbECommerceNewArrivalsProductSectionComponent({
  title = "New Arrivals Product Section",
  label,
  accentColor,
  className,
}: PbECommerceNewArrivalsProductSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="e-commerce"
      styleKey="new-arrivals-product-section"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
