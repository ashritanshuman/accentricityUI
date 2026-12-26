"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormEmailAndPasswordLoginFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormEmailAndPasswordLoginFormComponent({
  title = "Email and Password Login Form",
  label,
  accentColor,
  className,
}: PbLoginFormEmailAndPasswordLoginFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="email-and-password-login-form"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
