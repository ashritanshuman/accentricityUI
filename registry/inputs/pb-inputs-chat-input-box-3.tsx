"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsChatInputBox3ComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsChatInputBox3Component({
  title = "Chat Input Box (Style 3)",
  label,
  accentColor,
  className,
}: PbInputsChatInputBox3ComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="chat-input-box"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
