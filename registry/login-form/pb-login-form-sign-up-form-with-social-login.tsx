"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormSignUpFormWithSocialLoginComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormSignUpFormWithSocialLoginComponent({
  title = "Sign Up Form with Social Login",
  label,
  accentColor,
  className,
}: PbLoginFormSignUpFormWithSocialLoginComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="sign-up-form-with-social-login"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
