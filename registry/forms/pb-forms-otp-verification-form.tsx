"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsOtpVerificationFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsOtpVerificationFormComponent({
  title = "OTP Verification Form",
  label,
  accentColor,
  className,
}: PbFormsOtpVerificationFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="otp-verification-form"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
