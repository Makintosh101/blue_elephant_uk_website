# Website Catalogue API: Developer Hand-off

Everything the website developer needs to connect the website to Blue Elephant's equipment catalogue. It matches the contract agreed on 30 November 2026 and confirmed on 7 December 2026.

## Status on 8 December 2026

| Environment | State |
| --- | --- |
| Dev | Live. The endpoint and the image URLs are deployed. |
| Production | Not live yet. The endpoint has to be released to production first; Blue Elephant will confirm when it is. |

Build and test against dev now. Going live on production is then a change of two environment variables.

## Quick start

1. Get a dev API key from Blue Elephant (see "API keys").
2. Set two environment variables on the server. Never expose either to the browser.

   ```
   CATALOGUE_API_URL=https://be-app-api-service-dev-ot6qzqpgva-ew.a.run.app
   CATALOGUE_API_KEY=<the key>
   ```

3. Check the connection:

   ```bash
   curl -sS -H "X-API-Key: $CATALOGUE_API_KEY" \
     "$CATALOGUE_API_URL/api/integrations/v1/catalogue" \
     -o catalogue.json -w "%{http_code} %{time_total}s\n"
   ```

   Expect `200` and a file holding `data.categories`, `data.groups` and `data.items`.

4. Allow the image host in `next.config.ts` (see "Images").
5. Build the pages from `data`.

## Environments

| | Dev | Production |
| --- | --- | --- |
| `CATALOGUE_API_URL` | `https://be-app-api-service-dev-ot6qzqpgva-ew.a.run.app` | `https://be-app-api-service-qc652ookkq-ew.a.run.app` |
| Image host | `be-app-api-service-dev-ot6qzqpgva-ew.a.run.app` | `be-app-api-service-qc652ookkq-ew.a.run.app` |
| Rental items on 8 December 2026 | 119 | 936 |
| Key | Its own key | Its own key |

Dev and production are separate systems:

- A key issued for one does not work on the other.
- The data differs. Dev holds a smaller, older copy of the catalogue.
- Slugs are issued separately, so the same item can have a different slug on each. Never carry addresses or redirects from dev to production.

Agreed use on Vercel:

| Vercel environment | Source |
| --- | --- |
| Production | Production URL and production key |
| Preview | Dev URL and dev key |
| Local development | The test JSON file, with no call to the API |

## API keys

- Blue Elephant issues the key from its own app and sends it to you. It is shown once, so store it straight away in Vercel as a sensitive environment variable.
- A key starts with `bei_`.
- The key is granted this catalogue only. It gives no access to anything else.
- Never put the key in source control, in a URL, in client-side code, or in a ticket or message.
- **Replacing a key.** When Blue Elephant rotates a key, the old one stops working at once. Agree a time, update the variable in Vercel, and redeploy. Until then the site keeps serving its last good pages.

## The request

```
GET {CATALOGUE_API_URL}/api/integrations/v1/catalogue
X-API-Key: {CATALOGUE_API_KEY}
```

- GET only. There are no parameters and no paging: one call returns the whole published rental catalogue.
- Call it from the server only, once per rebuild or revalidation. Do not call it per item or per page view.
- Allow up to 60 seconds. The first call after a release, and the first call after many images change, is slower than the rest.
- The response is JSON, compressed in transit. For production's catalogue it is about 0.6 MB uncompressed today, and it grows as items and descriptions are added. Vercel's data cache does not keep a fetch response over 2 MB, so say if you depend on that cache and the response gets near the limit.

## The response

```json
{
  "data": {
    "generatedAt": "2026-12-07T21:20:07Z",
    "categories": [
      { "slug": "audio", "name": "Audio", "previousSlugs": [] }
    ],
    "groups": [
      { "slug": "amplifiers", "name": "Amplifiers", "category": "audio", "parent": null }
    ],
    "items": [
      {
        "slug": "d-b-audiotechnik-d40-and-ds10-dual-amplifier-rack",
        "category": "audio",
        "group": "amplifiers",
        "name": "d&b audiotechnik - D40 & DS10 Dual Amplifier Rack",
        "summary": "Amplifier - Dual Tour Rack",
        "description": "Amplifier - Dual Tour Rack",
        "specs": [
          { "label": "Weight", "value": "86.45 kg" }
        ],
        "images": [
          {
            "url": "https://be-app-api-service-qc652ookkq-ew.a.run.app/api/public/catalog/images/f2d3ae61-72bc-4ec9-b2cc-f51199d71620/208e9646b68d",
            "width": 1000,
            "height": 1000,
            "alt": "d&b audiotechnik - D40 & DS10 Dual Amplifier Rack"
          }
        ],
        "related": [],
        "previousPaths": [],
        "updatedAt": "2026-12-07T21:20:07Z"
      }
    ]
  },
  "correlation_id": "7871232c-a608-4f18-b16f-99405f7d3f8b"
}
```

General rules:

- Everything you need is inside `data`. `correlation_id` identifies the request for support.
- Every list is in display order. Keep that order on the site.
- An empty single value is `null`. An empty list is `[]`. Every field is always present.
- Dates are UTC, to the second.
- Ignore any field you do not recognise. Fields may be added later; none will be removed or renamed without agreement.
- No prices, stock or availability appear in any field.

### `categories`

The top level of the catalogue (13 in production today). The page address is `/equipment/<category>/<item-slug>`.

| Field | Type | Notes |
| --- | --- | --- |
| `slug` | string | Unique among categories and groups. |
| `name` | string | Display name. |
| `previousSlugs` | string[] | Former slugs of this category. Redirect the old category page, and every item address under it, to the current slug. |

### `groups`

Every level below a category, for navigation and filters only. Groups never appear in addresses.

| Field | Type | Notes |
| --- | --- | --- |
| `slug` | string | Unique among categories and groups. Two groups with the same name get different slugs, for example `video-cable` and `video-cable-2`. |
| `name` | string | Display name. Names can repeat. |
| `category` | string | Slug of the category the group belongs to. |
| `parent` | string or null | Slug of the group above it. `null` means it sits directly under the category. Today groups nest up to three deep below a category. |

Only categories and groups that contain published items are sent.

### `items`

| Field | Type | Notes |
| --- | --- | --- |
| `slug` | string | Unique across the whole catalogue. It stays the same when the product is renamed. |
| `category` | string | Slug of the item's category. |
| `group` | string or null | Slug of the item's group. `null` when the item sits directly on its category. |
| `name` | string | Display name. |
| `summary` | string or null | One line, 160 characters at most. It is the description on one line, or the group's name when the item has no description. |
| `description` | string or null | Longer text. Most items have none or only a few words today. May contain line breaks; it is plain text, not HTML. |
| `specs` | array | `{ "label", "value" }` pairs, ready to display. May be empty. |
| `images` | array | See "Images". May be empty. |
| `related` | string[] | Slugs of related items. Always empty for now. |
| `previousPaths` | string[] | Former addresses of this item, each as `<category-slug>/<item-slug>`. Redirect each one to the current address. |
| `updatedAt` | string | When anything in this item's entry last changed, including its images and its address. Use it for `lastModified` in the sitemap. |

Specs you can expect today:

- **Weight**, in kilograms: `86.45 kg`, `1,234.5 kg`.
- **Dimensions**, height × length × width in metres: `0.08 × 0.24 × 0.51 m`. Many items have no dimensions yet, because the stored values are still being corrected.

Display `label` and `value` as given. Do not parse them; more labels may be added.

## Images

Each entry in `images` has:

| Field | Notes |
| --- | --- |
| `url` | Public. It needs no key, and it never expires. |
| `width`, `height` | The picture's size in pixels. |
| `alt` | The item's name. |

- The last part of the URL is a version. When a picture is replaced, the item gets a new URL, so a URL always shows the same picture. Current URLs are served with `Cache-Control: public, max-age=31536000, immutable`.
- Pictures are JPEG, PNG, WebP or GIF. Nearly all are WebP.
- Always use the URLs from the latest response. Do not build image URLs yourself, and do not rely on a URL from an older response.
- An image URL answers `404` once its item leaves the catalogue or the image is removed or hidden.

Next.js configuration, with both hosts so preview and production both work:

```ts
// next.config.ts
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'be-app-api-service-dev-ot6qzqpgva-ew.a.run.app',
        pathname: '/api/public/catalog/images/**',
      },
      {
        protocol: 'https',
        hostname: 'be-app-api-service-qc652ookkq-ew.a.run.app',
        pathname: '/api/public/catalog/images/**',
      },
    ],
  },
};

export default nextConfig;
```

## Addresses and redirects

- An item's address is `/equipment/<category>/<slug>`, using `category` and `slug` from the item.
- **Renamed product:** the slug does not change, so the address does not change.
- **Item moved to another category, or a slug changed by Blue Elephant:** the old address appears in the item's `previousPaths`. Serve a 301 from it to the current address.
- **Category slug changed:** the old slug appears in the category's `previousSlugs`, and each affected item also lists its old address in `previousPaths`.
- **Item removed from the catalogue:** it is simply absent from the response. As agreed, redirect its old address to its category page. The API does not list removed items, so keep the addresses you have published. If the item returns, it has the same slug.

## Errors

A failed request returns `application/problem+json`:

```json
{
  "type": "https://api.becompanion.app/problems/invalid_api_key",
  "title": "Unauthorized",
  "status": 401,
  "code": "invalid_api_key",
  "detail": "A valid API key is required.",
  "correlation_id": "b1f6847c-8988-4dd7-8b1a-78fcae556a70"
}
```

| Status | `code` | Meaning | What to do |
| --- | --- | --- | --- |
| 401 | `invalid_api_key` | The key is missing, wrong, revoked or expired, or it belongs to the other environment. | Do not retry. Check the variable; ask Blue Elephant if it looks right. |
| 403 | `endpoint_not_allowed` | The key is valid but has not been granted the catalogue. | Do not retry. Ask Blue Elephant. |
| 403 | `ip_not_allowed` | The key is restricted to certain source addresses. | Do not retry. Ask Blue Elephant. No restriction is planned. |
| 429 | `rate_limit_exceeded` | The key's request limit is used up. | Wait for the number of seconds in `Retry-After`. |
| 429 | `preauth_rate_limit_exceeded` | Too many requests from one address. | Wait and retry later. |
| 500 | `internal_error` | The API failed. | Retry later. Report it if it persists. |
| 503 | `api_manager_unavailable` | The API could not check the key. | Retry later. |

On any error, keep the last good build. Do not publish an empty catalogue. Treat a `200` whose `data.items` is empty the same way, unless Blue Elephant has told you the catalogue was cleared.

## Limits

- 60 requests a minute per key. Responses carry `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset` (seconds).
- 300 requests in 15 minutes per source address, counted before the key is checked.
- One call per rebuild is far inside both. Fetch the catalogue once per build and share the result between pages; do not let every page make its own call.

## Example

```ts
// src/lib/catalogue.ts
import 'server-only';

export type CatalogueCategory = { slug: string; name: string; previousSlugs: string[] };
export type CatalogueGroup = { slug: string; name: string; category: string; parent: string | null };
export type CatalogueImage = { url: string; width: number; height: number; alt: string };
export type CatalogueItem = {
  slug: string;
  category: string;
  group: string | null;
  name: string;
  summary: string | null;
  description: string | null;
  specs: { label: string; value: string }[];
  images: CatalogueImage[];
  related: string[];
  previousPaths: string[];
  updatedAt: string;
};
export type Catalogue = {
  generatedAt: string;
  categories: CatalogueCategory[];
  groups: CatalogueGroup[];
  items: CatalogueItem[];
};

export async function getCatalogue(): Promise<Catalogue> {
  const response = await fetch(`${process.env.CATALOGUE_API_URL}/api/integrations/v1/catalogue`, {
    headers: { 'X-API-Key': process.env.CATALOGUE_API_KEY ?? '' },
    next: { revalidate: 86400 },
    signal: AbortSignal.timeout(60_000),
  });
  if (!response.ok) {
    const problem = await response.json().catch(() => null);
    throw new Error(
      `Catalogue API ${response.status} ${problem?.code ?? ''} (correlation ${response.headers.get('x-correlation-id')})`,
    );
  }
  const { data } = (await response.json()) as { data: Catalogue };
  if (data.items.length === 0) throw new Error('Catalogue API returned no items');
  return data;
}
```

Throwing on failure is deliberate: a failed revalidation leaves the existing pages in place, and a failed build leaves the previous deployment live.

## Test files

| File | Contents |
| --- | --- |
| `website-catalogue-sample.json` | Nine real production items chosen to cover the cases: no description, no images, nothing but a name, a long description, dimensions, a kept pack size, an item directly on its category, and a group three levels deep. The `previousPaths` entry on the first item is invented to show the shape. |
| Full file, sent with this document | All 936 production items as built on 7 December 2026, for local development. |

Both files have the same shape as the live response, including the `data` wrapper.

Two limits on both files: their image URLs point at production and will not load until the production release, and their slugs are a preview, since production issues its slugs on its first live call. For working images, use a response from the dev API.

## Support

Send Blue Elephant:

- the `correlation_id` from the response body, or the `X-Correlation-ID` response header;
- the time of the request and the environment;
- the status code and `code`.

Never send the key itself. Blue Elephant logs each request: time, status, duration and source address, but not the key.

## Going live on production

1. Blue Elephant confirms the endpoint is released to production.
2. Blue Elephant issues the production key.
3. Set `CATALOGUE_API_URL` and `CATALOGUE_API_KEY` for the Production environment in Vercel.
4. Run the check from "Quick start" against production. Expect `200` and about 936 items.
5. Open one image URL from the response.
6. Deploy.

The first production call fixes every item's slug for good. Agree any change to how names or slugs look with Blue Elephant before step 4.
