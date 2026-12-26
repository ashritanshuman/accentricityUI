"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTeamSectionsTeamMembersWithProfileLinksComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTeamSectionsTeamMembersWithProfileLinksComponent({
  title = "Team Members with Profile Links",
  label,
  accentColor,
  className,
}: PbTeamSectionsTeamMembersWithProfileLinksComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="team-sections"
      styleKey="team-members-with-profile-links"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
