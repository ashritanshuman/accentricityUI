"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormLoginOrSignUpFormWithSoftBackdropComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormLoginOrSignUpFormWithSoftBackdropComponent({
  title = "Login or Sign Up Form with Soft Backdrop",
  label,
  accentColor,
  className,
}: PbLoginFormLoginOrSignUpFormWithSoftBackdropComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="login-or-sign-up-form-with-soft-backdrop"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
