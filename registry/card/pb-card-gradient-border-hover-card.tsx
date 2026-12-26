"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardGradientBorderHoverCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardGradientBorderHoverCardComponent({
  title = "Gradient Border Hover Card",
  label,
  accentColor,
  className,
}: PbCardGradientBorderHoverCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="gradient-border-hover-card"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
