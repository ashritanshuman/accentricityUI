"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAlertSuccessAlertLightComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAlertSuccessAlertLightComponent({
  title = "Success Alert Light",
  label,
  accentColor,
  className,
}: PbAlertSuccessAlertLightComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="alert"
      styleKey="success-alert-light"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
