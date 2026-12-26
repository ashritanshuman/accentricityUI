"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAlertSuccessAlertLightFillComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAlertSuccessAlertLightFillComponent({
  title = "Success Alert Light Fill",
  label,
  accentColor,
  className,
}: PbAlertSuccessAlertLightFillComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="alert"
      styleKey="success-alert-light-fill"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
