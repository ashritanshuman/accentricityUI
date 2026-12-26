"use client";

import React from "react";
import { WebsiteTemplateShell } from "@/components/templates/TemplateSections";
import { ALL_TEMPLATE_CONFIGS } from "@/data/template-configs";

export function ForgedTemplate() {
  const config = ALL_TEMPLATE_CONFIGS["forged"];
  if (!config) return null;
  return <WebsiteTemplateShell config={config} />;
}
