"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsUploadAreaSmallComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsUploadAreaSmallComponent({
  title = "Upload Area Small",
  label,
  accentColor,
  className,
}: PbInputsUploadAreaSmallComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="upload-area-small"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
