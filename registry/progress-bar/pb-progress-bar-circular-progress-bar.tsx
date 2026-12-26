"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbProgressBarCircularProgressBarComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbProgressBarCircularProgressBarComponent({
  title = "Circular Progress Bar",
  label,
  accentColor,
  className,
}: PbProgressBarCircularProgressBarComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="progress-bar"
      styleKey="circular-progress-bar"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
