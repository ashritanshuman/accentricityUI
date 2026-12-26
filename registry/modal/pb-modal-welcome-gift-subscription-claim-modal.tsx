"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbModalWelcomeGiftSubscriptionClaimModalComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbModalWelcomeGiftSubscriptionClaimModalComponent({
  title = "Welcome Gift Subscription Claim Modal",
  label,
  accentColor,
  className,
}: PbModalWelcomeGiftSubscriptionClaimModalComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="modal"
      styleKey="welcome-gift-subscription-claim-modal"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
