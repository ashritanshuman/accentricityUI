"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormSimpleLoginFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormSimpleLoginFormComponent({
  title = "Simple Login Form",
  label,
  accentColor,
  className,
}: PbLoginFormSimpleLoginFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="simple-login-form"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
