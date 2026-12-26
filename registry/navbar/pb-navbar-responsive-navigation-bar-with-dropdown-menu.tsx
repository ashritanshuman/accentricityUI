"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNavbarResponsiveNavigationBarWithDropdownMenuComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNavbarResponsiveNavigationBarWithDropdownMenuComponent({
  title = "Responsive Navigation Bar With Dropdown Menu",
  label,
  accentColor,
  className,
}: PbNavbarResponsiveNavigationBarWithDropdownMenuComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="navbar"
      styleKey="responsive-navigation-bar-with-dropdown-menu"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
