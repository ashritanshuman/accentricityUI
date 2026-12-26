"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNavbarNavbarLightWithShadowComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNavbarNavbarLightWithShadowComponent({
  title = "Navbar Light with Shadow",
  label,
  accentColor,
  className,
}: PbNavbarNavbarLightWithShadowComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="navbar"
      styleKey="navbar-light-with-shadow"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
