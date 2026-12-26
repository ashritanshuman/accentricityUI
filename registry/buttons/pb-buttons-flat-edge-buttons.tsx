"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsFlatEdgeButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsFlatEdgeButtonsComponent({
  title = "Flat Edge Buttons",
  label,
  accentColor,
  className,
}: PbButtonsFlatEdgeButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="flat-edge-buttons"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
