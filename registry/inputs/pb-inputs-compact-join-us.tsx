"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsCompactJoinUsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsCompactJoinUsComponent({
  title = "Compact Join Us",
  label,
  accentColor,
  className,
}: PbInputsCompactJoinUsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="compact-join-us"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
