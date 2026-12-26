"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeMoreInformationBadgeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeMoreInformationBadgeComponent({
  title = "More Information Badge",
  label,
  accentColor,
  className,
}: PbBadgeMoreInformationBadgeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="more-information-badge"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
