"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAlertErrorAlertLightFillComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAlertErrorAlertLightFillComponent({
  title = "Error Alert Light Fill",
  label,
  accentColor,
  className,
}: PbAlertErrorAlertLightFillComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="alert"
      styleKey="error-alert-light-fill"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
