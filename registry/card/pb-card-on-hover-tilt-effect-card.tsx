"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardOnHoverTiltEffectCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardOnHoverTiltEffectCardComponent({
  title = "On Hover Tilt Effect Card",
  label,
  accentColor,
  className,
}: PbCardOnHoverTiltEffectCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="on-hover-tilt-effect-card"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
