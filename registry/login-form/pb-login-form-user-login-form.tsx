"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormUserLoginFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormUserLoginFormComponent({
  title = "User Login Form",
  label,
  accentColor,
  className,
}: PbLoginFormUserLoginFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="user-login-form"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
