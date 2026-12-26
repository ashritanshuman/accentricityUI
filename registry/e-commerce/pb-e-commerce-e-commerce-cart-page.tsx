"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbECommerceECommerceCartPageComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbECommerceECommerceCartPageComponent({
  title = "E-Commerce Cart Page",
  label,
  accentColor,
  className,
}: PbECommerceECommerceCartPageComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="e-commerce"
      styleKey="e-commerce-cart-page"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
