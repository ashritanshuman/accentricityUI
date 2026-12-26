"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardSimpleCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardSimpleCardComponent({
  title = "Simple Card",
  label,
  accentColor,
  className,
}: PbCardSimpleCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="simple-card"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
