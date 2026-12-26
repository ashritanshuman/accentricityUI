import { describe, expect, it } from "vitest";
import { CATEGORIES, resolveCategoryBySlug } from "@/data/categories";
import { COMPONENTS, ComponentMetaSchema, getComponentBySlug } from "@/data/components";
import { TEMPLATES, TemplateMetaSchema, getTemplateBySlug } from "@/data/templates";
import { isComponentRegistered } from "@/lib/registry";
import { getTemplateComponent } from "@/lib/template-registry";
import { filterAndSortComponents } from "@/lib/search";

describe("Open UI Library Catalog & Schema", () => {
  it("contains all 735 valid component records across 63 categories", () => {
    expect(CATEGORIES).toHaveLength(63);
    expect(COMPONENTS).toHaveLength(735);
    for (const item of COMPONENTS) {
      expect(() => ComponentMetaSchema.parse(item)).not.toThrow();
      expect(isComponentRegistered(item.slug)).toBe(true);
    }
  });

  it("contains all 42 valid website templates backed by registered modules", () => {
    expect(TEMPLATES).toHaveLength(42);
    for (const tmpl of TEMPLATES) {
      expect(() => TemplateMetaSchema.parse(tmpl)).not.toThrow();
      expect(getTemplateComponent(tmpl.slug)).not.toBeNull();
    }
    expect(getTemplateBySlug("saasly")?.category).toBe("SaaS & Software");
  });

  it("normalizes calendar and PrebuiltUI category aliases", () => {
    expect(resolveCategoryBySlug("calender")?.slug).toBe("calendar");
    expect(resolveCategoryBySlug("calendar")?.slug).toBe("calendar");
    expect(resolveCategoryBySlug("pricing-card")?.slug).toBe("pricing");
    expect(resolveCategoryBySlug("dropdown-menu")?.slug).toBe("dropdowns");
    expect(resolveCategoryBySlug("image-gallery")?.slug).toBe("gallery");
    expect(resolveCategoryBySlug("social-media")?.slug).toBe("socials");
  });

  it("filters and ranks search results accurately", () => {
    const results = filterAndSortComponents(COMPONENTS, "cart", null, "featured");
    expect(results.some((c) => c.slug === "add-to-cart-button")).toBe(true);
    expect(getComponentBySlug("add-to-cart-button")?.category).toBe("buttons");
    expect(getComponentBySlug("hero-section") ?? getComponentBySlug("marketing-hero-section")).toBeDefined();
  });
});
