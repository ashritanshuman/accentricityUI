"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithUsersReviewsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithUsersReviewsComponent({
  title = "Hero Section with Users Reviews",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithUsersReviewsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-users-reviews"
      index={30}
      accentColor={accentColor}
      className={className}
    />
  );
}
