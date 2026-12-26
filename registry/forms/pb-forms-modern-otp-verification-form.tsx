"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsModernOtpVerificationFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsModernOtpVerificationFormComponent({
  title = "Modern OTP Verification Form",
  label,
  accentColor,
  className,
}: PbFormsModernOtpVerificationFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="modern-otp-verification-form"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
