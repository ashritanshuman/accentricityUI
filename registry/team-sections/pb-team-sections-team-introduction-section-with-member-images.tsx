"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTeamSectionsTeamIntroductionSectionWithMemberImagesComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTeamSectionsTeamIntroductionSectionWithMemberImagesComponent({
  title = "Team Introduction Section with Member Images",
  label,
  accentColor,
  className,
}: PbTeamSectionsTeamIntroductionSectionWithMemberImagesComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="team-sections"
      styleKey="team-introduction-section-with-member-images"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
