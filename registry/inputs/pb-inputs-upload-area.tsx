"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsUploadAreaComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsUploadAreaComponent({
  title = "Upload Area",
  label,
  accentColor,
  className,
}: PbInputsUploadAreaComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="upload-area"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
