"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormLoginFormDarkThemeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormLoginFormDarkThemeComponent({
  title = "Login Form Dark theme",
  label,
  accentColor,
  className,
}: PbLoginFormLoginFormDarkThemeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="login-form-dark-theme"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
