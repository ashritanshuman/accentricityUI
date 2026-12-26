"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaTeamMemberCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaTeamMemberCardComponent({
  title = "Team Member Card",
  label,
  accentColor,
  className,
}: PbCtaTeamMemberCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="team-member-card"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
