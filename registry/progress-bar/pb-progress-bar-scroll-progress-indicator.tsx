"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbProgressBarScrollProgressIndicatorComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbProgressBarScrollProgressIndicatorComponent({
  title = "Scroll Progress Indicator",
  label,
  accentColor,
  className,
}: PbProgressBarScrollProgressIndicatorComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="progress-bar"
      styleKey="scroll-progress-indicator"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
