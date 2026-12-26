"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardGlowingBorderOnHoverCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardGlowingBorderOnHoverCardComponent({
  title = "Glowing border on Hover Card",
  label,
  accentColor,
  className,
}: PbCardGlowingBorderOnHoverCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="glowing-border-on-hover-card"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
