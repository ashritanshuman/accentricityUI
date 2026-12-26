"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardExperienceCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardExperienceCardComponent({
  title = "Experience Card",
  label,
  accentColor,
  className,
}: PbCardExperienceCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="experience-card"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
