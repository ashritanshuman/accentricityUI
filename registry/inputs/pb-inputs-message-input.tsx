"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsMessageInputComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsMessageInputComponent({
  title = "Message Input",
  label,
  accentColor,
  className,
}: PbInputsMessageInputComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="message-input"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
