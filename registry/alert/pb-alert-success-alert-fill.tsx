"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAlertSuccessAlertFillComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAlertSuccessAlertFillComponent({
  title = "Success Alert Fill",
  label,
  accentColor,
  className,
}: PbAlertSuccessAlertFillComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="alert"
      styleKey="success-alert-fill"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
