"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsUploadAreaWithTitleComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsUploadAreaWithTitleComponent({
  title = "Upload Area with Title",
  label,
  accentColor,
  className,
}: PbInputsUploadAreaWithTitleComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="upload-area-with-title"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
