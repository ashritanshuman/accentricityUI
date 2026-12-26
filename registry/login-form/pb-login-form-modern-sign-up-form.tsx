"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormModernSignUpFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormModernSignUpFormComponent({
  title = "Modern Sign-Up Form",
  label,
  accentColor,
  className,
}: PbLoginFormModernSignUpFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="modern-sign-up-form"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
