"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNavbarNavbarWithThemeToggleComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNavbarNavbarWithThemeToggleComponent({
  title = "Navbar with Theme Toggle",
  label,
  accentColor,
  className,
}: PbNavbarNavbarWithThemeToggleComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="navbar"
      styleKey="navbar-with-theme-toggle"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
