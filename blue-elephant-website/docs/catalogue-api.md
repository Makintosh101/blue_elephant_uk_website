# Catalogue API contract (draft)

The agreement between the website and the App's API Backend for the equipment catalogue (phase 4). Both sides build to this document; change it here first, by agreement, before changing either side.

Status: **draft for the backend developer to review.** Open questions are marked.

## Principles (fixed, from `AGENTS.md`)

- The website's **server** calls the API with a read-only key from the environment (`CATALOGUE_API_URL`, `CATALOGUE_API_KEY`). The key and the API are never exposed to a browser.
- Responses are cached for **24 hours** (Next.js ISR, `revalidate: 86400`). Every category and item page is pre-rendered to static HTML, so search engines and AI crawlers — which largely do not run JavaScript — read finished pages. If the API is down, visitors keep getting the last good version.
- **No prices** in the responses or on the website.

## Endpoints

Versioned, server-to-server, JSON. Authentication: the read-only key in a header (suggested: `Authorization: Bearer <key>`).

### 1. `GET /v1/catalogue`

The full public catalogue in one response (paginate with `?page=` only if it outgrows a single response). Used to build the category pages, the item URLs (`generateStaticParams`) and the sitemap.

```json
{
  "generatedAt": "2026-11-30T09:00:00Z",
  "categories": [
    { "slug": "video", "name": "Video", "summary": "One line for the category page" }
  ],
  "items": [
    {
      "slug": "aquilon-rs2-rack",
      "category": "video",
      "name": "Barco Event Master Aquilon RS2 rack",
      "summary": "One line for listings and search results",
      "updatedAt": "2026-11-28T09:00:00Z"
    }
  ]
}
```

### 2. `GET /v1/catalogue/items/{slug}`

Everything the item page shows. (Open question: if the catalogue is small — under a few thousand items — fold this into the list response and drop this endpoint.)

```json
{
  "slug": "aquilon-rs2-rack",
  "category": "video",
  "name": "Barco Event Master Aquilon RS2 rack",
  "summary": "One line for listings",
  "description": "Full paragraphs for the item page.",
  "specs": [
    { "label": "Weight", "value": "86.45 kg" },
    { "label": "Power", "value": "2 x 16A" }
  ],
  "images": [
    {
      "url": "https://…/aquilon-rs2.webp",
      "width": 1600,
      "height": 1200,
      "alt": "Aquilon RS2 processor in a rack, front view"
    }
  ],
  "related": ["barco-e2-rack", "d40-ds10-rack"],
  "updatedAt": "2026-11-28T09:00:00Z"
}
```

## Field rules

| Field | Rule |
|---|---|
| `slug` | **Stable and URL-safe**: lowercase, hyphens, derived from the product name, never a database id. It becomes the public address `/equipment/<category>/<slug>` — a search ranking asset. Changing one is a breaking change: see redirects below |
| `updatedAt` | Required on every item. Feeds `lastModified` in the sitemap so crawlers know what to re-crawl |
| `images[]` | Each image needs `width`, `height` and `alt` (required by the site's accessibility rules). Stable URLs, long cache lifetime |
| `specs[]` | Label/value pairs, display-ready. Numbers formatted per the brand rules: `86.45 kg`, `182,000` never `182k` |
| Prices | Never present, in any field |

## Slug changes and retired items

- If a slug must change, the item carries `"previousSlugs": ["old-slug"]` so the website can serve 301 redirects and keep the accumulated ranking.
- Retired items disappear from the list response. The website then 301-redirects the old address to its category page, which keeps most of the search value. (Open question: confirm this is the preferred behaviour, versus a "no longer in the fleet" page.)

## What the website does with it (commitments on this side)

- Pre-renders every category and item page as static HTML, revalidated daily.
- Gives every page `metadata` (title, description, canonical) and `Product` JSON-LD structured data — no `offers`, since there are no prices — for search engines and AI answer engines.
- Adds every item and category page to `src/app/sitemap.ts` automatically with `lastModified` from `updatedAt`.
- Never calls the API from the browser, never exposes the key, never shows a price.

## Next step

The backend developer supplies a **sample JSON response** matching (or correcting) the shapes above. The website side is then built and tested against that fixture, so going live is only setting `CATALOGUE_API_URL` and `CATALOGUE_API_KEY` in Vercel.

## Open questions

1. One endpoint or two (fold item detail into the list)?
2. Retired items: redirect to category, or a dedicated page?
3. Image hosting: are API image URLs public and long-lived, or should the website copy images into `public/media/` at build time?
4. Roughly how many items and categories, now and in two years? (Decides pagination and the one-vs-two endpoint question.)
