"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbProgressBarLabeledProgressBarComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbProgressBarLabeledProgressBarComponent({
  title = "Labeled Progress Bar",
  label,
  accentColor,
  className,
}: PbProgressBarLabeledProgressBarComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="progress-bar"
      styleKey="labeled-progress-bar"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
