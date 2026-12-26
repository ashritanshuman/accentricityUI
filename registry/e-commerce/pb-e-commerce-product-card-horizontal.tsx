"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbECommerceProductCardHorizontalComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbECommerceProductCardHorizontalComponent({
  title = "Product Card Horizontal",
  label,
  accentColor,
  className,
}: PbECommerceProductCardHorizontalComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="e-commerce"
      styleKey="product-card-horizontal"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
