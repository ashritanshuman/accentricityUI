"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormLoginSignUpDarkComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormLoginSignUpDarkComponent({
  title = "Login / Sign Up ( dark )",
  label,
  accentColor,
  className,
}: PbLoginFormLoginSignUpDarkComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="login-sign-up-dark"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
