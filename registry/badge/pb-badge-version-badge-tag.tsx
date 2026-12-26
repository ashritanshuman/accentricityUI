"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeVersionBadgeTagComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeVersionBadgeTagComponent({
  title = "Version Badge Tag",
  label,
  accentColor,
  className,
}: PbBadgeVersionBadgeTagComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="version-badge-tag"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
