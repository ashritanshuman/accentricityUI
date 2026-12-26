"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAlertSuccessAlertWhiteComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAlertSuccessAlertWhiteComponent({
  title = "Success Alert White",
  label,
  accentColor,
  className,
}: PbAlertSuccessAlertWhiteComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="alert"
      styleKey="success-alert-white"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
