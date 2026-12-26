"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbECommerceMyOrdersPageComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbECommerceMyOrdersPageComponent({
  title = "My Orders Page",
  label,
  accentColor,
  className,
}: PbECommerceMyOrdersPageComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="e-commerce"
      styleKey="my-orders-page"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
