"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsSignInFormWithSocialsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsSignInFormWithSocialsComponent({
  title = "Sign In Form with Socials",
  label,
  accentColor,
  className,
}: PbFormsSignInFormWithSocialsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="sign-in-form-with-socials"
      index={17}
      accentColor={accentColor}
      className={className}
    />
  );
}
