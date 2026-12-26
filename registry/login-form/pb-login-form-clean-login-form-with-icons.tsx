"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormCleanLoginFormWithIconsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormCleanLoginFormWithIconsComponent({
  title = "Clean Login Form with Icons",
  label,
  accentColor,
  className,
}: PbLoginFormCleanLoginFormWithIconsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="clean-login-form-with-icons"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
