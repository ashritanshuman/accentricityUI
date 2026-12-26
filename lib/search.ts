import type { ComponentMeta } from "@/data/components";

export type SortOption = "featured" | "az" | "za" | "recent";

/** Score and filter components across name, slug, category, description, and tags. */
export function filterAndSortComponents(
  items: ComponentMeta[],
  query: string,
  categorySlug: string | null,
  sort: SortOption = "featured",
): ComponentMeta[] {
  const q = query.trim().toLowerCase();
  const normalizedCat = categorySlug === "calender" ? "calendar" : categorySlug;

  let filtered = items.filter((item) => {
    if (normalizedCat && normalizedCat !== "all" && item.category !== normalizedCat) {
      return false;
    }
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.slug.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  if (q) {
    filtered = [...filtered].sort((a, b) => {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();
      const aScore = (aName === q ? 100 : aName.startsWith(q) ? 50 : aName.includes(q) ? 20 : 0) + (a.slug.includes(q) ? 10 : 0);
      const bScore = (bName === q ? 100 : bName.startsWith(q) ? 50 : bName.includes(q) ? 20 : 0) + (b.slug.includes(q) ? 10 : 0);
      if (bScore !== aScore) return bScore - aScore;
      return a.name.localeCompare(b.name);
    });
    return filtered;
  }

  const copy = [...filtered];
  if (sort === "az") copy.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === "za") copy.sort((a, b) => b.name.localeCompare(a.name));
  else if (sort === "recent") copy.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || a.name.localeCompare(b.name));
  else {
    copy.sort(
      (a, b) =>
        Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
        Number(b.status === "tested") - Number(a.status === "tested") ||
        Number(b.status === "implemented") - Number(a.status === "implemented") ||
        a.name.localeCompare(b.name),
    );
  }
  return copy;
}
