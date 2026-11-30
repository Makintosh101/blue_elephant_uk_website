# Catalogue API contract

The agreement between the website and the App's API Backend for the equipment catalogue (phase 4). Both sides build to this document; change it here first, by agreement, before changing either side.

Status: **agreed with the backend on 30 November 2026 (second review round folded in), awaiting a sample JSON response built from real production items.** Two open items remain, listed at the end.

## Principles (fixed, from `AGENTS.md`)

- The website's **server** calls the API with a read-only key from the environment (`CATALOGUE_API_URL`, `CATALOGUE_API_KEY`). The key and the API are never exposed to a browser.
- Responses are cached for **24 hours** (Next.js ISR, `revalidate: 86400`). Every category and item page is pre-rendered to static HTML, so search engines and AI crawlers — which largely do not run JavaScript — read finished pages. If the API is down, visitors keep getting the last good version.
- **No prices** in the responses or on the website.

## The endpoint

One endpoint, covering the **rental catalogue only**; it (936 items today, under 2,000 expected within two years) fits in a single response, so item detail is folded into the list.

```
GET /api/integrations/v1/catalogue
X-API-Key: <read-only key issued for this site>
```

The website makes **one call per rebuild** (at most a few per day) and never fetches per item — well inside the 60 requests/minute key limit.

The integrations platform wraps every response; the catalogue sits inside `data`:

```json
{
  "data": {
    "generatedAt": "2026-11-30T09:00:00Z",
    "categories": [
      { "slug": "video", "name": "Video", "previousSlugs": [] }
    ],
    "groups": [
      { "slug": "led-processing", "name": "LED processing", "category": "video", "parent": null }
    ],
    "items": [
      {
        "slug": "aquilon-rs2-rack",
        "category": "video",
        "group": "led-processing",
        "name": "Barco Event Master Aquilon RS2 rack",
        "summary": "One line for listings, derived from description and category. May be empty.",
        "description": "Copy for the item page. May be empty.",
        "specs": [
          { "label": "Weight", "value": "86.45 kg" },
          { "label": "Dimensions", "value": "1,200 × 800 × 600 mm" }
        ],
        "images": [
          {
            "url": "https://…/aquilon-rs2.webp",
            "width": 1600,
            "height": 1200,
            "alt": "Barco Event Master Aquilon RS2 rack"
          }
        ],
        "related": ["barco-e2-rack"],
        "previousPaths": ["video/aquilon-rs2"],
        "updatedAt": "2026-11-28T09:00:00Z"
      }
    ]
  },
  "correlation_id": "…"
}
```

Groups nest two to four levels deep via `parent` (a group slug, or `null` at the top of a category). Group names repeat within a category, so **group slugs are stored and unique across the catalogue, like item slugs**. An item's `group` may be empty: a few items sit directly on a top-level category.

## Addresses, slugs and redirects

- The public address is `/equipment/<category>/<item-slug>` with **one category level**: the 13 top-level categories. The 230 groups never appear in addresses; they organise category pages and filters only, so a group rename or move never breaks a link.
- `slug` is **unique across the whole catalogue on its own**, stable, lowercase-hyphenated from the product name, never a database id. `category` is carried as a separate field.
- If an item's slug or top-level category ever changes, `previousPaths` lists the former `<category>/<slug>` pairs. The website serves 301 redirects from each to the current address, keeping accumulated search ranking.
- If a top-level category is renamed, the category carries `previousSlugs` so the category page and every item address under it redirect too.
- **Retired/unpublished items simply disappear from the response.** The website 301-redirects their old address to the category page.

## Field rules

| Field | Rule |
|---|---|
| `updatedAt` | Required on every item, and moves when **anything** the website shows changes — including images and slugs, not only catalogue edits. Feeds `lastModified` in the sitemap |
| `summary` | May be empty |
| `description` | May be empty (521 of 936 items today), and most existing ones are short labels such as "Power Cable", not paragraphs. See thin content below |
| `specs[]` | Label/value pairs, display-ready, derived from stored weight (kg) and dimensions (mm). Dimensions are **height × length × width**, in that order. May be empty. Numbers formatted per the brand rules: `86.45 kg`, `182,000` never `182k` |
| `images[]` | May be empty (137 of 936 items, about 15%). Each image has a **permanent URL**, `width`, `height` and `alt` (derived from the item name is acceptable) |
| `related` | Optional; omitted or empty at launch |
| Prices | Never present, in any field |

## Thin content and the sitemap

Pages with only a name, category, image and a few specs still render — nothing is hidden from visitors. But per this site's standing rule (a page joins the sitemap only when its real content is in place):

- An item is indexable only when its description reaches a **minimum length, proposed at 160 characters** — a short label such as "Power Cable" does not count as content. Below that, the page is served with `robots: noindex` and left out of the sitemap. The length check lives on the website side.
- The moment a real description is added, the next daily revalidation flips the item to indexable automatically. This makes content writing incremental: every description written is a new page in search.
- Today only 3 items pass 160 characters, so effectively the whole catalogue starts as noindex and grows visible as copy is written.

## What the website does with it (commitments on this side)

- Pre-renders every category and item page as static HTML, revalidated daily, from the single list call.
- Gives every indexable page `metadata` (title, description, canonical) and `Product` JSON-LD structured data — no `offers`, since there are no prices.
- Adds indexable item and category pages to `src/app/sitemap.ts` automatically with `lastModified` from `updatedAt`.
- Serves 301 redirects for `previousPaths` and for retired items (to their category page).
- Never calls the API from the browser, never exposes the key, never shows a price, never invents content for empty fields.

## Next step

The backend supplies:

1. A **sample JSON response built from real production items**, including at least one item with no description, one with no images, and one with `previousPaths` (that entry will be invented and marked as such, since slugs are not stored yet).
2. The **API base URL** and the **image host name**, so the website can set `CATALOGUE_API_URL` and add the image host to the Next.js image allowlist (`images.remotePatterns` in `next.config.ts`).

The website side is then built and tested against the fixture, so going live is only setting `CATALOGUE_API_URL` and `CATALOGUE_API_KEY` in Vercel — plus the backend's production promotion of the new catalogue endpoint (the integrations platform itself is already live).

## Open items

1. **Thin-content policy confirmation** — the 160-character rule above follows this repository's conventions but means nearly all 936 item pages start noindexed; Blue Elephant to confirm the rule and the threshold, or choose to keep thin items out of the build entirely.

## Settled

- **Growth figure: under 2,000 items in two years** (Blue Elephant, 30 November 2026). The single-response design holds; no pagination needed.
