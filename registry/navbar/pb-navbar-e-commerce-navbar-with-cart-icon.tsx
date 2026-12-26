"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNavbarECommerceNavbarWithCartIconComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNavbarECommerceNavbarWithCartIconComponent({
  title = "E-commerce Navbar with Cart Icon",
  label,
  accentColor,
  className,
}: PbNavbarECommerceNavbarWithCartIconComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="navbar"
      styleKey="e-commerce-navbar-with-cart-icon"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
