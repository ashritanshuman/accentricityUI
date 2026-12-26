"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerFreeShippingAndDiscountCodeBarComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerFreeShippingAndDiscountCodeBarComponent({
  title = "Free Shipping And Discount Code Bar",
  label,
  accentColor,
  className,
}: PbBannerFreeShippingAndDiscountCodeBarComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="free-shipping-and-discount-code-bar"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
