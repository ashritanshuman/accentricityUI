"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardFlipHoverCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardFlipHoverCardComponent({
  title = "Flip Hover Card",
  label,
  accentColor,
  className,
}: PbCardFlipHoverCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="flip-hover-card"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
