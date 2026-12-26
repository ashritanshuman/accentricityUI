"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSearchBarSearchBarWithMicrophoneIconComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSearchBarSearchBarWithMicrophoneIconComponent({
  title = "Search Bar with Microphone Icon",
  label,
  accentColor,
  className,
}: PbSearchBarSearchBarWithMicrophoneIconComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="search-bar"
      styleKey="search-bar-with-microphone-icon"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
