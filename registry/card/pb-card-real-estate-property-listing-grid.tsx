"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardRealEstatePropertyListingGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardRealEstatePropertyListingGridComponent({
  title = "Real Estate Property Listing Grid",
  label,
  accentColor,
  className,
}: PbCardRealEstatePropertyListingGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="real-estate-property-listing-grid"
      index={17}
      accentColor={accentColor}
      className={className}
    />
  );
}
