"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormModernLoginSignUpFormWithIconsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormModernLoginSignUpFormWithIconsComponent({
  title = "Modern Login / Sign Up Form with Icons",
  label,
  accentColor,
  className,
}: PbLoginFormModernLoginSignUpFormWithIconsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="modern-login-sign-up-form-with-icons"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
