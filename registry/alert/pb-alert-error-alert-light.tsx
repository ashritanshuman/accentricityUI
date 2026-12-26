"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAlertErrorAlertLightComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAlertErrorAlertLightComponent({
  title = "Error Alert Light",
  label,
  accentColor,
  className,
}: PbAlertErrorAlertLightComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="alert"
      styleKey="error-alert-light"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
