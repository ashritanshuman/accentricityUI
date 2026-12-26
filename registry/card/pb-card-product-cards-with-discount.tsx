"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardProductCardsWithDiscountComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardProductCardsWithDiscountComponent({
  title = "Product Cards with Discount",
  label,
  accentColor,
  className,
}: PbCardProductCardsWithDiscountComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="product-cards-with-discount"
      index={19}
      accentColor={accentColor}
      className={className}
    />
  );
}
