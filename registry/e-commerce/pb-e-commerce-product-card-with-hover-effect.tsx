"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbECommerceProductCardWithHoverEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbECommerceProductCardWithHoverEffectComponent({
  title = "Product Card with Hover Effect",
  label,
  accentColor,
  className,
}: PbECommerceProductCardWithHoverEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="e-commerce"
      styleKey="product-card-with-hover-effect"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
