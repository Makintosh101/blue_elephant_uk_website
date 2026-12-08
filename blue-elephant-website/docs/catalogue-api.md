# Catalogue API contract

The agreement between the website and the App's API Backend for the equipment catalogue (phase 4). Both sides build to this document; change it here first, by agreement, before changing either side.

Status: **final, agreed by both sides on 30 November 2026 and confirmed on 7 December 2026.** The backend delivered the endpoint on dev, the sample and the full test file on 8 December 2026, and the website side is built against them (see Delivered and built). What remains is the backend's release of the endpoint to production.

## Principles (fixed, from `AGENTS.md`)

- The website's **server** calls the API with a read-only key from the environment (`CATALOGUE_API_URL`, `CATALOGUE_API_KEY`). The key and the API are never exposed to a browser.
- Responses are at most **24 hours** old. Since 8 December 2026 they are refreshed together once a night, and afresh on every deployment (`docs/deployment.md` > Nightly refresh); the 24-hour limit (`revalidate: 86400`) remains as the safety net. Every category and item page is pre-rendered to static HTML, so search engines and AI crawlers — which largely do not run JavaScript — read finished pages. If the API is down, visitors keep getting the last good version.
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

- An item is indexable only when its description reaches a **minimum length of 160 characters** — a short label such as "Power Cable" does not count as content. Below that, the page is served with `robots: noindex` and left out of the sitemap. The length check lives on the website side.
- The moment a real description is added, the next nightly refresh flips the item to indexable automatically. This makes content writing incremental: every description written is a new page in search.
- Today only 3 items pass 160 characters, so effectively the whole catalogue starts as noindex and grows visible as copy is written.

## What the website does with it (commitments on this side)

- Pre-renders every category and item page as static HTML, revalidated daily, from the single list call.
- Gives every indexable page `metadata` (title, description, canonical) and `Product` JSON-LD structured data — no `offers`, since there are no prices.
- Adds indexable item and category pages to `src/app/sitemap.ts` automatically with `lastModified` from `updatedAt`.
- Serves 301 redirects for `previousPaths` and for retired items (to their category page).
- Never calls the API from the browser, never exposes the key, never shows a price, never invents content for empty fields.

## Delivered and built

The backend's hand-off of 8 December 2026 (`website-catalogue-api-developer-handoff.md`, kept at the repository root) carries the base URLs, image hosts, error codes, limits and the go-live steps. Where it is more specific than the text above, it wins:

- **Dimensions are in metres**, height × length × width: `0.08 × 0.24 × 0.51 m`. Many items have none yet. Specs are shown exactly as sent, never parsed.
- **`summary` is never empty**: it is the description on one line (160 characters at most), or the group's name when there is no description.
- **Groups nest up to three deep** below a category (217 groups in production on 7 December 2026).
- **`related` is always empty** for now; the "Often hired with" section appears by itself once it is filled.
- **Image addresses are versioned and permanent**, but only ever taken from the latest response. They answer 404 once an item or image leaves the catalogue.
- Dev and production are separate systems with their own keys, data and slugs. Nothing is carried from one to the other.

Checked against the live dev API on 8 December 2026:

- The response has exactly the agreed shape. Dev holds **one category (Audio), 31 groups and 119 items**, so previews show a much smaller catalogue than production will.
- All 312 pictures are on the dev image host under the allowed path and load without a key.
- Every item's `updatedAt` is the time of the first call made with a key (when dev issued its slugs) and did not move on later calls.
- **The dev key's limit is lower than the hand-off's 60 a minute.** It began at one request a minute and ten a day; Blue Elephant raised it on 8 December 2026, and the response now says `RateLimit-Limit: 5` over a minute. A call over the limit gets `429 rate_limit_exceeded` with `Retry-After`. The website waits for `Retry-After` when it is a minute or less and asks again, up to three times, so builds started together all finish. A longer wait (a spent daily allowance answers with a `Retry-After` that runs to midnight UTC) is not waited for: the build fails and the previous deployment stays live. Every build that has to call the API uses one request. Confirm the production key's limits with the App team before launch.
- **Dev sends more pictures than the production file for the same items**: 312 pictures on its 119 items (up to nine on one item), where the production file has 161 for those same items. Dev never sends fewer. The D40 & DS10 Dual Amplifier Rack has nine on dev and two in the production file.
- **Picture order is carried and honoured.** On dev, 75 of the 76 items with more than one picture first arrived in ascending id order, which is the fallback when no order has been set in the App. When Blue Elephant moved a picture to the front of one item in the dev App on 8 December 2026, the next response listed it first and that item's `updatedAt` moved to the time of that response. Muted pictures are never sent: Blue Elephant confirmed on 8 December 2026 that the API leaves them out, so the feed needs no flag for them and the website shows every picture it receives (see Pictures below).

How the website side works:

| Part | Where | Notes |
|---|---|---|
| Rules | `src/lib/catalogue.ts` | Types, addresses, redirects, the 160-character rule, the sitemap list, the category page grouping. No fetching, so it is tested directly (`test/catalogue.test.tsx`) |
| Reading the API | `src/lib/catalogue-api.ts`, through `src/lib/integrations-api.ts` | Server only. One call, shared by every page, refreshed once a night with the team (`docs/deployment.md` > Nightly refresh); a 60-second limit. On `429` it waits for `Retry-After` and asks again, three attempts at most. Any other failed call, a missing list or an empty `items` throws, so the last good pages stay in place |
| Pages | `src/app/equipment/` | `/equipment` (search and the categories), `/equipment/<category>` and `/equipment/<category>/<item>`, all pre-rendered and refreshed once a night. An item that appears between builds is rendered on its first visit |
| Search | `src/app/equipment/search.json`, `src/components/EquipmentSearch.tsx` | The browser fetches a list of names built by the website's own server. It never calls the catalogue API |
| Pictures | `images.remotePatterns` in `next.config.ts` | Both image hosts are allowed. `next/image` fetches and resizes them on the server, so the site's Content-Security-Policy needs no outside image host. A picture carries only `url`, `width`, `height` and `alt`: the order of the list is the only ordering, and there is no flag for a muted, hidden or main picture. The website shows every picture sent, in the order sent: the first on the item's card and as the large picture on its page, the rest as thumbnails. A picture that must not appear has to be left out by the API |
| Sitemap | `src/app/sitemap.ts` | Every category, plus each item whose description reaches 160 characters, with `lastModified` from `updatedAt` |

Three points to know:

- **Without `CATALOGUE_API_URL` and `CATALOGUE_API_KEY` the site uses the supplied file** (`src/content/catalogue-fixture.json`: all 936 production items as built on 7 December 2026), as agreed for local development. It is shown **without pictures**, because the file's image addresses are production ones that are not live yet and image addresses are only good from the latest response. A launched site (`SITE_INDEXABLE=true`) refuses to build without both variables rather than publish the file.
- **Redirects are sent as 308**, the permanent redirect Next.js issues from a page. Search engines treat it exactly as a 301. The API does not list removed items and the website keeps no record of its own, so **any unknown item address under a real category redirects to that category's page**; an unknown category is a 404.
- **A price in free text is withheld.** The API has no price field, but one item's description in the 7 December file contains a purchase price (`g2-digital-1u-nano-w310-rack-mount-computer-unit`). When a summary or description contains a money amount, the website shows neither for that item and names it in the build log, until the text is corrected in the App.

## Search engines

Checked on 8 December 2026 with a local build in launched mode (`SITE_INDEXABLE=true`), against a stand-in API whose data changed between two nightly refreshes. Nothing is indexed yet: the whole site asks crawlers to stay away until launch.

What a launched site offers:

| Pages | Offered to search engines |
|---|---|
| Each category page | Yes, and in the sitemap, dated by its most recently changed item |
| An item whose description reaches 160 characters | Yes, and in the sitemap, dated by its `updatedAt` |
| Every other item | No: `noindex, follow`. Visitors can still use the page |
| `/equipment` itself | No, until its introduction is written (`noindex` set in `src/app/equipment/page.tsx`) |

- **On the production file of 7 December 2026 that is 13 categories and 2 items of 936.** A third item is long enough, but its text is withheld because it contains a price. The two are a handling note to hirers and a specification list, not sales copy.
- **The sitemap follows the nightly refresh.** In the check, an item whose description was written overnight was in the sitemap on the first request after the refresh, with its new date, and its page had changed from `noindex` to `index`. An item that had left the catalogue redirected to its category and was gone from the site's search.
- **Every item page** has its own canonical address and `Product` structured data (name, category, description, specifications, pictures; no `offers`). The name, description and specifications are in the HTML itself. With no prices, the price-and-rating style of search result is not expected.
- **Not built yet**, both on the launch checklist in `docs/deployment.md`: `/llms.txt` and `BreadcrumbList` structured data.
- **Do not go indexable on dev data.** Dev has one category and its own slugs. The site must be on the App's production API first.

Open with Blue Elephant since 8 December 2026: whether to offer more of the catalogue. The 160-character rule (Settled, below) guards against thousands of near-empty pages. The routes are to write descriptions in the App (recommended), to lower the length, or to index items that have a picture and specifications without a description. The last two are small changes to `isIndexable` in `src/lib/catalogue.ts`. No change has been decided.

Going live on production is `docs/deployment.md` > Moving to the App's production API. The first production call fixes every item's slug for good.

## Settled

- **Growth figure: under 2,000 items in two years** (Blue Elephant, 30 November 2026). The single-response design holds; no pagination needed.
- **Thin content: rendered but noindexed** (Blue Elephant, 30 November 2026). Every item page is built and visible to visitors; it becomes indexable when its description reaches 160 characters, as described under "Thin content and the sitemap".
