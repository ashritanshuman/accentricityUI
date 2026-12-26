"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbECommerceProductCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbECommerceProductCardComponent({
  title = "Product Card",
  label,
  accentColor,
  className,
}: PbECommerceProductCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="e-commerce"
      styleKey="product-card"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
