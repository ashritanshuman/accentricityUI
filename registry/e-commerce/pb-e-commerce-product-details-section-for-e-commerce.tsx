"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbECommerceProductDetailsSectionForECommerceComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbECommerceProductDetailsSectionForECommerceComponent({
  title = "Product Details Section for E-commerce",
  label,
  accentColor,
  className,
}: PbECommerceProductDetailsSectionForECommerceComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="e-commerce"
      styleKey="product-details-section-for-e-commerce"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
