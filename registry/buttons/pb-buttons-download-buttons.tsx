"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsDownloadButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsDownloadButtonsComponent({
  title = "Download Buttons",
  label,
  accentColor,
  className,
}: PbButtonsDownloadButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="download-buttons"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
