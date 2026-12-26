"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormLoginFormWithBorderComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormLoginFormWithBorderComponent({
  title = "Login Form with Border",
  label,
  accentColor,
  className,
}: PbLoginFormLoginFormWithBorderComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="login-form-with-border"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
