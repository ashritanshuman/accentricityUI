"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNavbarResponsiveNavigationBarWithMobileMenuComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNavbarResponsiveNavigationBarWithMobileMenuComponent({
  title = "Responsive Navigation Bar With Mobile Menu",
  label,
  accentColor,
  className,
}: PbNavbarResponsiveNavigationBarWithMobileMenuComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="navbar"
      styleKey="responsive-navigation-bar-with-mobile-menu"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
