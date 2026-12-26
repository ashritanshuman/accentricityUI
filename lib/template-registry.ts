import { lazy, type ComponentType } from "react";

export type AnyTemplateComponent = ComponentType;

const TEMPLATE_LOADERS: Record<string, () => Promise<AnyTemplateComponent>> = {
  "saasly": () => import("@/templates/saasly").then((m) => m.SaaslyTemplate as AnyTemplateComponent),
  "alphagrid": () => import("@/templates/alphagrid").then((m) => m.AlphagridTemplate as AnyTemplateComponent),
  "buildify": () => import("@/templates/buildify").then((m) => m.BuildifyTemplate as AnyTemplateComponent),
  "elevate": () => import("@/templates/elevate").then((m) => m.ElevateTemplate as AnyTemplateComponent),
  "eliana": () => import("@/templates/eliana").then((m) => m.ElianaTemplate as AnyTemplateComponent),
  "maison": () => import("@/templates/maison").then((m) => m.MaisonTemplate as AnyTemplateComponent),
  "restro": () => import("@/templates/restro").then((m) => m.RestroTemplate as AnyTemplateComponent),
  "medicare": () => import("@/templates/medicare").then((m) => m.MedicareTemplate as AnyTemplateComponent),
  "eduvia": () => import("@/templates/eduvia").then((m) => m.EduviaTemplate as AnyTemplateComponent),
  "archino": () => import("@/templates/archino").then((m) => m.ArchinoTemplate as AnyTemplateComponent),
  "design": () => import("@/templates/design").then((m) => m.DesignTemplate as AnyTemplateComponent),
  "pixels": () => import("@/templates/pixels").then((m) => m.PixelsTemplate as AnyTemplateComponent),
  "tonsor": () => import("@/templates/tonsor").then((m) => m.TonsorTemplate as AnyTemplateComponent),
  "forged": () => import("@/templates/forged").then((m) => m.ForgedTemplate as AnyTemplateComponent),
  "weddingly": () => import("@/templates/weddingly").then((m) => m.WeddinglyTemplate as AnyTemplateComponent),
  "agentix": () => import("@/templates/agentix").then((m) => m.AgentixTemplate as AnyTemplateComponent),
  "interio": () => import("@/templates/interio").then((m) => m.InterioTemplate as AnyTemplateComponent),
  "moksha": () => import("@/templates/moksha").then((m) => m.MokshaTemplate as AnyTemplateComponent),
  "prompt2app": () => import("@/templates/prompt2app").then((m) => m.Prompt2AppTemplate as AnyTemplateComponent),
  "material": () => import("@/templates/material").then((m) => m.MaterialTemplate as AnyTemplateComponent),
  "revexa": () => import("@/templates/revexa").then((m) => m.RevexaTemplate as AnyTemplateComponent),
  "relay": () => import("@/templates/relay").then((m) => m.RelayTemplate as AnyTemplateComponent),
  "kofi": () => import("@/templates/kofi").then((m) => m.KofiTemplate as AnyTemplateComponent),
  "quickstay": () => import("@/templates/quickstay").then((m) => m.QuickStayTemplate as AnyTemplateComponent),
  "landing": () => import("@/templates/landing").then((m) => m.LandingTemplate as AnyTemplateComponent),
  "mapple": () => import("@/templates/mapple").then((m) => m.MappleTemplate as AnyTemplateComponent),
  "slidex": () => import("@/templates/slidex").then((m) => m.SlideXTemplate as AnyTemplateComponent),
  "launchify": () => import("@/templates/launchify").then((m) => m.LaunchifyTemplate as AnyTemplateComponent),
  "novara": () => import("@/templates/novara").then((m) => m.NovaraTemplate as AnyTemplateComponent),
  "imagine": () => import("@/templates/imagine").then((m) => m.ImagineTemplate as AnyTemplateComponent),
  "pawora": () => import("@/templates/pawora").then((m) => m.PaworaTemplate as AnyTemplateComponent),
  "genesis": () => import("@/templates/genesis").then((m) => m.GenesisTemplate as AnyTemplateComponent),
  "dentcare": () => import("@/templates/dentcare").then((m) => m.DentCareTemplate as AnyTemplateComponent),
  "amble": () => import("@/templates/amble").then((m) => m.AmbleTemplate as AnyTemplateComponent),
  "shopease": () => import("@/templates/shopease").then((m) => m.ShopEaseTemplate as AnyTemplateComponent),
  "pixel-io": () => import("@/templates/pixel-io").then((m) => m.PixelIoTemplate as AnyTemplateComponent),
  "estate": () => import("@/templates/estate").then((m) => m.EstateTemplate as AnyTemplateComponent),
  "clinova": () => import("@/templates/clinova").then((m) => m.ClinovaTemplate as AnyTemplateComponent),
  "baked": () => import("@/templates/baked").then((m) => m.BakedTemplate as AnyTemplateComponent),
  "ryan": () => import("@/templates/ryan").then((m) => m.RyanTemplate as AnyTemplateComponent),
  "fintara": () => import("@/templates/fintara").then((m) => m.FintaraTemplate as AnyTemplateComponent),
  "genify": () => import("@/templates/genify").then((m) => m.GenifyTemplate as AnyTemplateComponent),
};

const TEMPLATE_CACHE = new Map<string, AnyTemplateComponent>();

export function getTemplateComponent(slug: string): AnyTemplateComponent | null {
  const loader = TEMPLATE_LOADERS[slug];
  if (!loader) return null;
  let cached = TEMPLATE_CACHE.get(slug);
  if (!cached) {
    cached = lazy(async () => {
      const comp = await loader();
      return { default: comp };
    });
    TEMPLATE_CACHE.set(slug, cached);
  }
  return cached;
}
