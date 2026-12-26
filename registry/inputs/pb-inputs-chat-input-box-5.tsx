"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsChatInputBox5ComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsChatInputBox5Component({
  title = "Chat Input Box (Style 5)",
  label,
  accentColor,
  className,
}: PbInputsChatInputBox5ComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="chat-input-box"
      index={17}
      accentColor={accentColor}
      className={className}
    />
  );
}
