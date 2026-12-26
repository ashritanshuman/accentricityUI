"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTeamSectionsTeamIntroductionWithImageGalleryComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTeamSectionsTeamIntroductionWithImageGalleryComponent({
  title = "Team Introduction with Image Gallery",
  label,
  accentColor,
  className,
}: PbTeamSectionsTeamIntroductionWithImageGalleryComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="team-sections"
      styleKey="team-introduction-with-image-gallery"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
