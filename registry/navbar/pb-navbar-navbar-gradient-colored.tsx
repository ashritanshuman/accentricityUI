"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNavbarNavbarGradientColoredComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNavbarNavbarGradientColoredComponent({
  title = "Navbar Gradient Colored",
  label,
  accentColor,
  className,
}: PbNavbarNavbarGradientColoredComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="navbar"
      styleKey="navbar-gradient-colored"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
