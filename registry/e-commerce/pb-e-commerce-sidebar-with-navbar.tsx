"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbECommerceSidebarWithNavbarComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbECommerceSidebarWithNavbarComponent({
  title = "Sidebar With Navbar",
  label,
  accentColor,
  className,
}: PbECommerceSidebarWithNavbarComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="e-commerce"
      styleKey="sidebar-with-navbar"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
