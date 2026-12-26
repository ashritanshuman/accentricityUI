"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNavbarStickyNavbarWithScrollEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNavbarStickyNavbarWithScrollEffectComponent({
  title = "Sticky Navbar (with scroll effect)",
  label,
  accentColor,
  className,
}: PbNavbarStickyNavbarWithScrollEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="navbar"
      styleKey="sticky-navbar-with-scroll-effect"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
