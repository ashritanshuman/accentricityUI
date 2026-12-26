"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbECommerceProductListForAdminPanelComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbECommerceProductListForAdminPanelComponent({
  title = "Product List for Admin Panel",
  label,
  accentColor,
  className,
}: PbECommerceProductListForAdminPanelComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="e-commerce"
      styleKey="product-list-for-admin-panel"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
