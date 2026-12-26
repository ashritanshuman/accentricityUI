"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsContactUseFormWithEmailComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsContactUseFormWithEmailComponent({
  title = "Contact use Form with Email",
  label,
  accentColor,
  className,
}: PbFormsContactUseFormWithEmailComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="contact-use-form-with-email"
      index={19}
      accentColor={accentColor}
      className={className}
    />
  );
}
