"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsForgotPasswordFormDarkComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsForgotPasswordFormDarkComponent({
  title = "Forgot Password Form Dark",
  label,
  accentColor,
  className,
}: PbFormsForgotPasswordFormDarkComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="forgot-password-form-dark"
      index={22}
      accentColor={accentColor}
      className={className}
    />
  );
}
