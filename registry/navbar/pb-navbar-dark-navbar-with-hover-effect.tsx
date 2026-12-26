"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNavbarDarkNavbarWithHoverEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNavbarDarkNavbarWithHoverEffectComponent({
  title = "Dark Navbar with Hover Effect",
  label,
  accentColor,
  className,
}: PbNavbarDarkNavbarWithHoverEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="navbar"
      styleKey="dark-navbar-with-hover-effect"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
