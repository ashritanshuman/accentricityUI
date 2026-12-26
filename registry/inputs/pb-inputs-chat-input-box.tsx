"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsChatInputBoxComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsChatInputBoxComponent({
  title = "Chat Input Box",
  label,
  accentColor,
  className,
}: PbInputsChatInputBoxComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="chat-input-box"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
