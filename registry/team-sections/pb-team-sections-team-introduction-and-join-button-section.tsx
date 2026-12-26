"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTeamSectionsTeamIntroductionAndJoinButtonSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTeamSectionsTeamIntroductionAndJoinButtonSectionComponent({
  title = "Team Introduction and Join Button Section",
  label,
  accentColor,
  className,
}: PbTeamSectionsTeamIntroductionAndJoinButtonSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="team-sections"
      styleKey="team-introduction-and-join-button-section"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
