"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNavbarNavbarWithPromotionalBannerComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNavbarNavbarWithPromotionalBannerComponent({
  title = "Navbar With Promotional Banner",
  label,
  accentColor,
  className,
}: PbNavbarNavbarWithPromotionalBannerComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="navbar"
      styleKey="navbar-with-promotional-banner"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
