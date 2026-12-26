"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTeamSectionsInteractiveTeamMemberProfileShowcaseComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTeamSectionsInteractiveTeamMemberProfileShowcaseComponent({
  title = "Interactive Team Member Profile Showcase",
  label,
  accentColor,
  className,
}: PbTeamSectionsInteractiveTeamMemberProfileShowcaseComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="team-sections"
      styleKey="interactive-team-member-profile-showcase"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
