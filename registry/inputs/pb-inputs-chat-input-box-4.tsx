"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsChatInputBox4ComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsChatInputBox4Component({
  title = "Chat Input Box (Style 4)",
  label,
  accentColor,
  className,
}: PbInputsChatInputBox4ComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="chat-input-box"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
