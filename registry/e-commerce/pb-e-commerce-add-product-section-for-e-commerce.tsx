"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbECommerceAddProductSectionForECommerceComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbECommerceAddProductSectionForECommerceComponent({
  title = "Add Product Section for E-commerce",
  label,
  accentColor,
  className,
}: PbECommerceAddProductSectionForECommerceComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="e-commerce"
      styleKey="add-product-section-for-e-commerce"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
