"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAlertErrorAlertWhiteComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAlertErrorAlertWhiteComponent({
  title = "Error Alert White",
  label,
  accentColor,
  className,
}: PbAlertErrorAlertWhiteComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="alert"
      styleKey="error-alert-white"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
