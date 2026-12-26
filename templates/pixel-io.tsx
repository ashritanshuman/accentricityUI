"use client";

import React from "react";
import { WebsiteTemplateShell } from "@/components/templates/TemplateSections";
import { ALL_TEMPLATE_CONFIGS } from "@/data/template-configs";

export function PixelIoTemplate() {
  const config = ALL_TEMPLATE_CONFIGS["pixel-io"];
  if (!config) return null;
  return <WebsiteTemplateShell config={config} />;
}
