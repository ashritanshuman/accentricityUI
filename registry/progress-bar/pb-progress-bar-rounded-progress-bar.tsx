"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbProgressBarRoundedProgressBarComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbProgressBarRoundedProgressBarComponent({
  title = "Rounded Progress Bar",
  label,
  accentColor,
  className,
}: PbProgressBarRoundedProgressBarComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="progress-bar"
      styleKey="rounded-progress-bar"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
