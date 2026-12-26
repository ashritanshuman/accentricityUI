"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormSignUpFormWithIconsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormSignUpFormWithIconsComponent({
  title = "Sign Up Form with Icons",
  label,
  accentColor,
  className,
}: PbLoginFormSignUpFormWithIconsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="sign-up-form-with-icons"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
