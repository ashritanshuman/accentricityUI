"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardMusicCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardMusicCardComponent({
  title = "Music Card",
  label,
  accentColor,
  className,
}: PbCardMusicCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="music-card"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
