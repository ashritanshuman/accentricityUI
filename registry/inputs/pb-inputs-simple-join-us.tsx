"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsSimpleJoinUsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsSimpleJoinUsComponent({
  title = "Simple Join Us",
  label,
  accentColor,
  className,
}: PbInputsSimpleJoinUsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="simple-join-us"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
