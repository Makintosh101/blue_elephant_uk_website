/* The equipment catalogue as the App's API Backend sends it, and the rules the website applies to it
   (docs/catalogue-api.md). Nothing here fetches: reading the API is src/lib/catalogue-api.ts, server only. */

export type CatalogueCategory = { slug: string; name: string; previousSlugs: string[] };
export type CatalogueGroup = { slug: string; name: string; category: string; parent: string | null };
export type CatalogueImage = { url: string; width: number; height: number; alt: string };
export type CatalogueSpec = { label: string; value: string };
export type CatalogueItem = {
  slug: string;
  category: string;
  group: string | null;
  name: string;
  summary: string | null;
  description: string | null;
  specs: CatalogueSpec[];
  images: CatalogueImage[];
  related: string[];
  previousPaths: string[];
  updatedAt: string;
};
export type Catalogue = { generatedAt: string; categories: CatalogueCategory[]; groups: CatalogueGroup[]; items: CatalogueItem[] };

/** An item page is offered to search engines once its description is at least this long. */
export const indexableDescriptionLength = 160;

export const equipmentPath = '/equipment';
export const categoryPath = (category: string) => `${equipmentPath}/${category}`;
export const itemPath = (item: Pick<CatalogueItem, 'category' | 'slug'>) => `${categoryPath(item.category)}/${item.slug}`;

/** Short labels such as "Power Cable" are not content: those pages render but stay noindex and out of the sitemap. */
export const isIndexable = (item: CatalogueItem) => (item.description?.trim().length ?? 0) >= indexableDescriptionLength;

/** Checks an API response and returns the catalogue inside it. Throws rather than returning an empty or
    half-formed catalogue, so a bad response leaves the last good pages in place. */
export function parseCatalogue(body: unknown): Catalogue {
  const data = (body as { data?: Partial<Catalogue> } | null)?.data;
  if (!data || !Array.isArray(data.categories) || !Array.isArray(data.groups) || !Array.isArray(data.items)) {
    throw new Error('Catalogue response is missing data.categories, data.groups or data.items');
  }
  if (data.items.length === 0) throw new Error('Catalogue response has no items');
  return data as Catalogue;
}

/** The same catalogue with no pictures. For the supplied local file, whose image addresses are not live. */
export const withoutImages = (catalogue: Catalogue): Catalogue => ({ ...catalogue, items: catalogue.items.map((item) => ({ ...item, images: [] })) });

const moneyAmount = /[£$€]\s?\d/;

/** The website never shows a price. The API has no price field, but free text can still carry one: an item whose
    summary or description holds a money amount has both withheld, and is reported, until the text is corrected in the App. */
export function withoutPrices(catalogue: Catalogue): { catalogue: Catalogue; withheld: string[] } {
  const withheld: string[] = [];
  const items = catalogue.items.map((item) => {
    if (![item.summary, item.description].some((text) => text && moneyAmount.test(text))) return item;
    withheld.push(item.slug);
    return { ...item, summary: null, description: null };
  });
  return { catalogue: { ...catalogue, items }, withheld };
}

export type CatalogueIndex = {
  catalogue: Catalogue;
  categories: Map<string, CatalogueCategory>;
  groups: Map<string, CatalogueGroup>;
  items: Map<string, CatalogueItem>;
  itemsByCategory: Map<string, CatalogueItem[]>;
  /** Former category slug -> the category that has it now. */
  formerCategories: Map<string, CatalogueCategory>;
  /** Former "<category>/<item>" address -> the item that has moved. */
  formerPaths: Map<string, CatalogueItem>;
};

/** Lookups over one catalogue. Every list keeps the order the API sent: that is the display order. */
export function indexCatalogue(catalogue: Catalogue): CatalogueIndex {
  const categories = new Map(catalogue.categories.map((category) => [category.slug, category]));
  const groups = new Map(catalogue.groups.map((group) => [group.slug, group]));
  const items = new Map<string, CatalogueItem>();
  const itemsByCategory = new Map<string, CatalogueItem[]>(catalogue.categories.map((category) => [category.slug, []]));
  const formerCategories = new Map<string, CatalogueCategory>();
  const formerPaths = new Map<string, CatalogueItem>();
  for (const category of catalogue.categories) for (const former of category.previousSlugs) formerCategories.set(former, category);
  for (const item of catalogue.items) {
    const siblings = itemsByCategory.get(item.category);
    if (!siblings) continue; // an item without a category has no address
    siblings.push(item);
    items.set(item.slug, item);
    for (const former of item.previousPaths) formerPaths.set(former, item);
  }
  return { catalogue, categories, groups, items, itemsByCategory, formerCategories, formerPaths };
}

export type Resolved<T> = T | { redirect: string } | undefined;

/** A category address: the category, a permanent redirect for a former slug, or nothing (404). */
export function resolveCategory(index: CatalogueIndex, slug: string): Resolved<{ category: CatalogueCategory }> {
  const category = index.categories.get(slug);
  if (category) return { category };
  const renamed = index.formerCategories.get(slug);
  return renamed ? { redirect: categoryPath(renamed.slug) } : undefined;
}

/** An item address: the item, a permanent redirect, or nothing (404).
    Former addresses and addresses under the wrong category go to the item's current address.
    An item that has left the catalogue is simply absent, so any other address under a real category
    goes to that category's page, as agreed for retired items. */
export function resolveItem(index: CatalogueIndex, categorySlug: string, itemSlug: string): Resolved<{ item: CatalogueItem }> {
  const item = index.items.get(itemSlug);
  if (item?.category === categorySlug) return { item };
  const moved = index.formerPaths.get(`${categorySlug}/${itemSlug}`) ?? item;
  if (moved) return { redirect: itemPath(moved) };
  const category = index.categories.get(categorySlug) ?? index.formerCategories.get(categorySlug);
  return category ? { redirect: categoryPath(category.slug) } : undefined;
}

/** The groups an item sits in, outermost first. Empty when the item sits directly on its category. */
export function groupTrail(index: CatalogueIndex, groupSlug: string | null): CatalogueGroup[] {
  const trail: CatalogueGroup[] = [];
  for (let group = groupSlug ? index.groups.get(groupSlug) : undefined; group && !trail.includes(group); group = group.parent ? index.groups.get(group.parent) : undefined) {
    trail.unshift(group);
  }
  return trail;
}

export type CatalogueSection = {
  group: CatalogueGroup;
  /** Items directly in this group. */
  items: CatalogueItem[];
  /** Every group nested below it that holds items, in display order, each with the groups between it and this one. */
  nested: { group: CatalogueGroup; within: CatalogueGroup[]; items: CatalogueItem[] }[];
  /** Items in this group and everything below it. */
  count: number;
};

/** A category page's contents: items directly on the category, then one section per top-level group. */
export function categorySections(index: CatalogueIndex, categorySlug: string): { ungrouped: CatalogueItem[]; sections: CatalogueSection[] } {
  const all = index.itemsByCategory.get(categorySlug) ?? [];
  const inGroup = new Map<string, CatalogueItem[]>();
  const ungrouped: CatalogueItem[] = [];
  for (const item of all) {
    const group = item.group ? index.groups.get(item.group) : undefined;
    if (!group || group.category !== categorySlug) { ungrouped.push(item); continue; }
    inGroup.set(group.slug, [...(inGroup.get(group.slug) ?? []), item]);
  }
  const groups = index.catalogue.groups.filter((group) => group.category === categorySlug);
  const below = (parent: CatalogueGroup, within: CatalogueGroup[], seen: Set<string>): CatalogueSection['nested'] =>
    groups.filter((group) => group.parent === parent.slug && !seen.has(group.slug)).flatMap((group) => {
      seen.add(group.slug);
      const items = inGroup.get(group.slug) ?? [];
      return [...(items.length ? [{ group, within, items }] : []), ...below(group, [...within, group], seen)];
    });
  const sections = groups
    // A group whose parent is missing from the response is shown at the top rather than lost.
    .filter((group) => !group.parent || !index.groups.has(group.parent))
    .map((group) => {
      const items = inGroup.get(group.slug) ?? [];
      const nested = below(group, [], new Set([group.slug]));
      return { group, items, nested, count: items.length + nested.reduce((sum, entry) => sum + entry.items.length, 0) };
    })
    .filter((section) => section.count > 0);
  return { ungrouped, sections };
}

/** Catalogue pages that are ready for search engines: every category, and each item with a real description. */
export function catalogueSitemap(index: CatalogueIndex): { path: string; lastModified: string }[] {
  const latest = (items: CatalogueItem[]) => items.reduce((max, item) => (item.updatedAt > max ? item.updatedAt : max), '');
  const categories = index.catalogue.categories
    .map((category) => ({ path: categoryPath(category.slug), lastModified: latest(index.itemsByCategory.get(category.slug) ?? []) }))
    .filter((entry) => entry.lastModified);
  const items = [...index.items.values()].filter(isIndexable).map((item) => ({ path: itemPath(item), lastModified: item.updatedAt }));
  return [...categories, ...items];
}

export type CatalogueSearchData = {
  /** [slug, name] */
  categories: [string, string][];
  /** Group names from the outermost in, e.g. "Microphones & Accessories / Lectern Microphones". */
  groups: string[];
  /** [name, slug, position in categories, position in groups or -1] */
  items: [string, string, number, number][];
};

/** A compact list of every item for the search box on the equipment page. Names and addresses only. */
export function catalogueSearchData(index: CatalogueIndex): CatalogueSearchData {
  const categories = index.catalogue.categories.map(({ slug, name }): [string, string] => [slug, name]);
  const categoryAt = new Map(categories.map(([slug], position) => [slug, position]));
  const groups: string[] = [];
  const groupAt = new Map<string, number>();
  const items = [...index.items.values()].map((item): [string, string, number, number] => {
    const trail = groupTrail(index, item.group);
    const key = trail.at(-1)?.slug;
    if (key && !groupAt.has(key)) groupAt.set(key, groups.push(trail.map((group) => group.name).join(' / ')) - 1);
    return [item.name, item.slug, categoryAt.get(item.category) ?? 0, key ? groupAt.get(key)! : -1];
  });
  return { categories, groups, items };
}
