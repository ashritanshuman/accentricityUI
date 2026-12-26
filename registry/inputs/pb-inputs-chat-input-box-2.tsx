"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsChatInputBox2ComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsChatInputBox2Component({
  title = "Chat Input Box (Style 2)",
  label,
  accentColor,
  className,
}: PbInputsChatInputBox2ComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="chat-input-box"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
