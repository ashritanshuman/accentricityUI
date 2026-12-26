"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormLoginFormWithSocialAuthComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormLoginFormWithSocialAuthComponent({
  title = "Login Form with Social Auth",
  label,
  accentColor,
  className,
}: PbLoginFormLoginFormWithSocialAuthComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="login-form-with-social-auth"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
