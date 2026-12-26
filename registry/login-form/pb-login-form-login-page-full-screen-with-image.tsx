"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbLoginFormLoginPageFullScreenWithImageComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbLoginFormLoginPageFullScreenWithImageComponent({
  title = "Login Page Full Screen with Image",
  label,
  accentColor,
  className,
}: PbLoginFormLoginPageFullScreenWithImageComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="login-form"
      styleKey="login-page-full-screen-with-image"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
