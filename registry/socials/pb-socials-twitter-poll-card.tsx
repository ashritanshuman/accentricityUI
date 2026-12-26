"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSocialsTwitterPollCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSocialsTwitterPollCardComponent({
  title = "Twitter Poll Card",
  label,
  accentColor,
  className,
}: PbSocialsTwitterPollCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="socials"
      styleKey="twitter-poll-card"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
