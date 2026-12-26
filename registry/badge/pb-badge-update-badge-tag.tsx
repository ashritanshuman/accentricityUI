"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeUpdateBadgeTagComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeUpdateBadgeTagComponent({
  title = "Update Badge Tag",
  label,
  accentColor,
  className,
}: PbBadgeUpdateBadgeTagComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="update-badge-tag"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
