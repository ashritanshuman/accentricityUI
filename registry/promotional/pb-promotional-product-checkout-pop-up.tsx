"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPromotionalProductCheckoutPopUpComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPromotionalProductCheckoutPopUpComponent({
  title = "Product Checkout Pop-Up",
  label,
  accentColor,
  className,
}: PbPromotionalProductCheckoutPopUpComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="promotional"
      styleKey="product-checkout-pop-up"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
