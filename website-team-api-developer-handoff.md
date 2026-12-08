# Website Team API: Developer Hand-off

Everything the website developer needs to show Blue Elephant's team on the website, grouped by department. It is the second endpoint for the website, after the equipment catalogue, and works the same way: same host, same key, same errors.

## Status on 8 December 2026

| Environment | State |
| --- | --- |
| Dev | Live. The endpoint is deployed and its data has been loaded once. |
| Production | Not live yet. Blue Elephant will confirm when it is. |

Two things are not finished, and the page should be built to cope with both:

- **Photos are not sent yet.** `photo` is `null` for every person. When photos are added, it becomes an object for a person who has one (see "Photos").
- **Most people have no department yet.** Blue Elephant is still setting departments in its own system. A person without one has `department: null`.

The response shape below is still open to your review. Say if something is missing or awkward before you build on it.

## Quick start

1. Ask Blue Elephant to add the team endpoint to your existing dev key. No new key is needed.
2. Use the variables you already have for the catalogue:

   ```
   CATALOGUE_API_URL=https://be-app-api-service-dev-ot6qzqpgva-ew.a.run.app
   CATALOGUE_API_KEY=<the key>
   ```

3. Check the connection:

   ```bash
   curl -sS -H "X-API-Key: $CATALOGUE_API_KEY" \
     "$CATALOGUE_API_URL/api/integrations/v1/team" \
     -o team.json -w "%{http_code} %{time_total}s\n"
   ```

   Expect `200` and a file holding `data.departments` and `data.people`. A `403` means the key has not been given the team endpoint yet.

4. Build the page from `data`.

## The request

```
GET {CATALOGUE_API_URL}/api/integrations/v1/team
X-API-Key: {CATALOGUE_API_KEY}
```

- GET only. No parameters and no paging: one call returns everyone.
- Call it from the server only, once per rebuild or revalidation. Never from the browser, and never expose the key.
- The response is small: a few kilobytes for about 30 people.
- Dev and production are separate systems with separate keys, as for the catalogue.

## The response

```json
{
  "data": {
    "generatedAt": "2026-12-08T16:00:00Z",
    "departments": [
      { "slug": "events", "name": "Events" }
    ],
    "people": [
      {
        "id": "00000000-0000-4000-8000-000000000002",
        "firstName": "Bea",
        "lastName": "Sample",
        "jobTitle": "Project Manager",
        "email": "bea.sample@blueelephantuk.com",
        "department": "events",
        "photo": null
      }
    ]
  },
  "correlation_id": "7871232c-a608-4f18-b16f-99405f7d3f8b"
}
```

- Everything you need is inside `data`. `correlation_id` identifies the request for support.
- Every field is always present. An empty value is `null`.
- Ignore any field you do not recognise. Fields may be added later; none will be removed or renamed without agreement.
- The person above is invented.

### `departments`

| Field | Type | Notes |
| --- | --- | --- |
| `slug` | string | Stable. It stays the same if Blue Elephant renames the department. Use it to match people to departments. |
| `name` | string | Display name, as typed by Blue Elephant. |

- Departments come in the order Blue Elephant has set. Keep that order.
- Every department is listed, including ones with nobody in them yet. Hide an empty department on the page if you prefer.
- Six exist today: Managment, Events, Venues, Production, Office, Warehouse. "Managment" is spelled that way at the source; Blue Elephant can correct it, and the slug `managment` will not change when they do.

### `people`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | Stable for a person. Use it as a list key. Do not use it in a page address. |
| `firstName` | string | |
| `lastName` | string | |
| `jobTitle` | string or null | Not everyone has one. |
| `email` | string or null | A work address at `blueelephantuk.com`. |
| `department` | string or null | The `slug` of one department, or `null` when none is set. |
| `photo` | object or null | `null` for everyone for now. See "Photos". |

- People are ordered by department, then first name, then last name. People with no department come last.
- There is no manual ordering of people within a department. If Blue Elephant wants a particular order, such as directors first, that needs agreeing and adding.
- There is no per-person date. Use `generatedAt` if the page needs a "last updated" date.
- There are no per-person pages planned, so there is no slug for a person.

### Who is included

Blue Elephant decides this in its own system, not on the website. A person appears when they are recorded there as a current Blue Elephant UK employee with an active sign-in. Someone who leaves is simply absent from the next response. About 30 people qualify today.

Do not keep a person on the site once they are gone from the response.

### Email addresses

Blue Elephant has chosen to send work email addresses. Whether and how they are shown on a public page is worth confirming with Blue Elephant before launch, since a published address will be collected by spam senders. The API sends the address as plain text and does nothing to disguise it.

## Photos

Not sent yet. When they are, a person who has a photo will carry:

```json
"photo": {
  "url": "https://<API host>/…",
  "width": 800,
  "height": 800,
  "alt": "Bea Sample"
}
```

- The shape will match catalogue images: a public, permanent URL that needs no key, the picture's size in pixels, and alt text.
- A person with no photo will still have `photo: null`. Fewer than a third of people have a photo today, so the page needs a fallback either way, such as initials.
- The image host will be the API host, already in your `images.remotePatterns` for the catalogue. The path will differ from the catalogue's, so the pattern will need one more entry; Blue Elephant will give you the exact path when photos are ready.

## Errors and limits

The same as the catalogue endpoint.

| Status | `code` | Meaning | What to do |
| --- | --- | --- | --- |
| 401 | `invalid_api_key` | The key is missing, wrong, revoked or expired, or belongs to the other environment. | Do not retry. Check the variable. |
| 403 | `endpoint_not_allowed` | The key is valid but has not been given the team endpoint. | Do not retry. Ask Blue Elephant. |
| 429 | `rate_limit_exceeded` | The key's request limit is used up. | Wait for the seconds in `Retry-After`. |
| 500 | `internal_error` | The API failed. | Retry later. Report it if it persists. |
| 503 | `api_manager_unavailable` | The API could not check the key. | Retry later. |

- Errors come as `application/problem+json` with a `correlation_id`.
- Each endpoint has its own count against the key's limit, which is 60 requests a minute unless Blue Elephant has changed it. One call per rebuild is far inside it.
- On any error, keep the last good build. Treat a `200` with no people the same way, unless Blue Elephant has told you the list was cleared.

## Example

```ts
// src/lib/team.ts
import 'server-only';

export type TeamDepartment = { slug: string; name: string };
export type TeamPhoto = { url: string; width: number; height: number; alt: string };
export type TeamPerson = {
  id: string;
  firstName: string;
  lastName: string;
  jobTitle: string | null;
  email: string | null;
  department: string | null;
  photo: TeamPhoto | null;
};
export type Team = { generatedAt: string; departments: TeamDepartment[]; people: TeamPerson[] };

export async function getTeam(): Promise<Team> {
  const response = await fetch(`${process.env.CATALOGUE_API_URL}/api/integrations/v1/team`, {
    headers: { 'X-API-Key': process.env.CATALOGUE_API_KEY ?? '' },
    next: { revalidate: 86400 },
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) {
    const problem = await response.json().catch(() => null);
    throw new Error(
      `Team API ${response.status} ${problem?.code ?? ''} (correlation ${response.headers.get('x-correlation-id')})`,
    );
  }
  const { data } = (await response.json()) as { data: Team };
  if (data.people.length === 0) throw new Error('Team API returned no people');
  return data;
}

// Departments in order, each with its people, then everyone with no department.
export function groupByDepartment(team: Team) {
  const groups = team.departments.map((department) => ({
    department,
    people: team.people.filter((person) => person.department === department.slug),
  }));
  return {
    groups: groups.filter((group) => group.people.length > 0),
    unassigned: team.people.filter((person) => person.department === null),
  };
}
```

The example has not been run in a Next.js project.

## Test file

`website-team-sample.json` has the live response's shape, including the `data` wrapper, for local development. Its six people are invented. It covers: a person with everything set, two in one department, no job title, no department, and no email. The six departments are the real ones.

No file of real people is supplied. Use the dev API for real data.

## How fresh the data is

A change in Blue Elephant's system reaches the API after Blue Elephant's next data refresh, and the website after its next rebuild. The refresh is run by hand at present; a regular schedule is still to be set. Ask Blue Elephant to refresh if you need a change to show on dev.

## Support

Send Blue Elephant the `correlation_id` from the response (or the `X-Correlation-ID` header), the time of the request, the environment, and the status and `code`. Never send the key.

## Going live on production

1. Blue Elephant confirms the team endpoint is released to production and its data is loaded there.
2. Blue Elephant adds the team endpoint to your production key.
3. Run the check from "Quick start" against the production URL.
4. Deploy.

---

# Addendum, 8 December 2026: team photos are live on the dev API

Supersedes "Photos" above and the two "not sent yet" lines in "Status".

Staff photos are now included in the team endpoint on dev. Nothing changes in how you call it: same host, same key, same request.

```
GET {CATALOGUE_API_URL}/api/integrations/v1/team
X-API-Key: {CATALOGUE_API_KEY}
```

Dev host: `https://be-app-api-service-dev-ot6qzqpgva-ew.a.run.app`

### What changed

Each person in `data.people` has a `photo` field. It is now an object for a person who has a photo, and `null` for everyone else.

```json
"photo": {
  "url": "https://be-app-api-service-dev-ot6qzqpgva-ew.a.run.app/api/public/team/photos/<person id>/<version>",
  "width": 400,
  "height": 225,
  "alt": "First Last"
}
```

- `url` is public and needs no key, so the browser or your image optimiser can fetch it directly.
- `width` and `height` are the picture's real size in pixels.
- `alt` is the person's name.

### What to know before building

- **Most people have no photo yet.** Today 9 of 31 people have one. The page needs a fallback for `photo: null`, such as initials.
- **The photos are small.** Most are 400 × 225 pixels (landscape) and one is 168 × 300 (portrait). Please do not enlarge them much beyond that. Tell us if the design needs larger pictures.
- **They are not a common shape.** Crop or fit them on the page, for example with `object-fit: cover`.
- **Formats** are JPEG, PNG or WebP. Today's are all PNG, up to about 100 KB.
- **Always use the URL from the latest response.** Do not build photo URLs yourself. The last part is a version, and it changes when a photo is replaced.
- **A photo URL answers `404`** once the person is no longer listed or their photo is removed.
- **Caching:** photos are served with `Cache-Control: public, max-age=3600` and an `ETag`. Please do not keep them longer than an hour, so that someone who leaves disappears from the site promptly. In Next.js, `images.minimumCacheTTL` applies to every image on the site and wins whenever it is longer than ours.

### Next.js image config

Add these to `images.remotePatterns` in `next.config.ts`, beside the catalogue entries:

```ts
{
  protocol: 'https',
  hostname: 'be-app-api-service-dev-ot6qzqpgva-ew.a.run.app',
  pathname: '/api/public/team/photos/**',
},
{
  protocol: 'https',
  hostname: 'be-app-api-service-qc652ookkq-ew.a.run.app',
  pathname: '/api/public/team/photos/**',
},
```

The second host is production. The team endpoint and photos are not live there yet; we will confirm when they are.

### Quick check

```bash
curl -sS -H "X-API-Key: $CATALOGUE_API_KEY" \
  "$CATALOGUE_API_URL/api/integrations/v1/team" -o team.json -w "%{http_code}\n"
```

Expect `200`. Nine people in `data.people` should have a `photo` object; open one `url` in a browser to see the picture. A `403` means the key has not been given the team endpoint: tell us.
