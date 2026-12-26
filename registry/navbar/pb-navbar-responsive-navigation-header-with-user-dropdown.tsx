"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNavbarResponsiveNavigationHeaderWithUserDropdownComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNavbarResponsiveNavigationHeaderWithUserDropdownComponent({
  title = "Responsive Navigation Header With User Dropdown",
  label,
  accentColor,
  className,
}: PbNavbarResponsiveNavigationHeaderWithUserDropdownComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="navbar"
      styleKey="responsive-navigation-header-with-user-dropdown"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
