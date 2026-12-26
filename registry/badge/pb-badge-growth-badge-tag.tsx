"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeGrowthBadgeTagComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeGrowthBadgeTagComponent({
  title = "Growth Badge Tag",
  label,
  accentColor,
  className,
}: PbBadgeGrowthBadgeTagComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="growth-badge-tag"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
