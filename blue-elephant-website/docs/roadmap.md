# Roadmap

Agreed 30 November 2026. Where the website is, what comes next, and what each step is waiting on. Pair this with `docs/site-map.md` (the structure), `docs/deployment.md` (how it ships) and `AGENTS.md` (the rules).

## Where we are

Phases 1 and 2 are done, and the site map is fully built: every agreed address has a real page (40 pages) on the development site at https://blueelephantukwebsite.vercel.app, with SAMPLE content and `noindex` on every page. The real domain serves a holding page and its DNS is managed in Vercel (`docs/deployment.md`). Favicons, the share card and Organization/WebSite structured data are in place. Pushes to `main` publish automatically; every branch gets a private preview.

## Status on 8 December 2026

The equipment catalogue and the team are connected to the App's API and checked against its **dev** system. The work is in pull request #5 (`feature/equipment-catalogue`), **not merged**: Blue Elephant will merge it once the App's production API is ready, so both go to `main` together. Until then the development site still shows the sample equipment and team pages, and the new ones are only on the pull request's preview link.

| Part | State | Detail |
|---|---|---|
| Equipment pages, search, redirects, sitemap | Built, checked against dev | `docs/catalogue-api.md` |
| Team on `/about` and `/about/team`, with photos from the API | Built, checked against dev | `docs/team-api.md` |
| One nightly refresh for both, and a fresh fetch on every deployment | Built; the Vercel schedule itself only runs on production, so it is untested | `docs/deployment.md` > Nightly refresh |
| Moving to the App's production API | Waiting on the App team | `docs/deployment.md` > Moving to the App's production API |

Not confirmed, and worth a look when work resumes:

- Whether `CATALOGUE_API_URL` and `CATALOGUE_API_KEY` are ticked for **Production** in Vercel as well as Preview and Development, and whether `CRON_SECRET` has been added.
- Why two preview builds failed at 20:41 and 20:43 UTC on 8 December. The same files built on the next three attempts; Vercel's log was not read (`docs/deployment.md` > Change log).
- `sandbox/build.tsx` fails on `main` since the TypeScript 7 upgrade (`ts.ScriptTarget` is no longer there). It is separate from this work and not fixed.

## Phase 3 — real content

The templates do not change; the sample content does.

Build work:

- ~~Build the three missing pages: `/about/team`, `/about/values`, and `/guides` with `/guides/<article>`~~ Done, 3 December 2026 (guides stay out of the menu and sitemap until articles exist).
- Replace `src/content/sample.ts` with real content files.
- Make the contact and quote forms send (today they are for show).
- As each page's real content lands: add it to `src/app/sitemap.ts` and remove its `noindex`. Launch readiness is per page, not big bang.

Content Blue Elephant supplies (the bottleneck — start collecting now):

| Content | For |
|---|---|
| Copy for the eight service pages and eight market pages | `/services/*`, `/markets/*` |
| Real projects: name, client (with the client's permission — never invented), photos, market and service tags | `/work/*` |
| Partner venue list and the venue services offer | `/venues/*` |
| Team photos, and one line per person; values and sustainability commitments. Names, job titles and departments now come from the App's team API (`docs/team-api.md`) | `/about/*` |
| Privacy, terms and cookie policy text; careers information | footer pages |
| Licensed photography, with alt text | everywhere |

Anything not yet supplied appears on the page as `[IN SQUARE BRACKETS, CAPITALS]`, per `AGENTS.md`.

Decisions needed before phase 3 starts:

1. **Form destination.** Where do contact and quote submissions go: an email service or the App's backend? This is the one place a new dependency may be justified; decide before building. Spam protection is decided with it: a honeypot field and server-side validation first, and Cloudflare Turnstile (cookieless) if a challenge proves necessary — never Google reCAPTCHA, which would force a consent banner.
2. **Legal text.** Who writes and approves privacy, terms and cookies.
3. **Guides.** First topics, or park the section.

## Phase 4 — catalogue and kit list

- ~~The equipment catalogue is read from the App's API Backend by the server only, with a read-only key from the environment (`CATALOGUE_API_URL`, `CATALOGUE_API_KEY`), cached for 24 hours. Never from the browser; no prices on the website.~~ Built, 8 December 2026: `/equipment`, a page per category and a page per item, with search, redirects for former addresses and the image allowlist (`docs/catalogue-api.md` > Delivered and built).
- ~~Catalogue pages join the sitemap automatically.~~ Done with the above: categories, and items once their description reaches 160 characters.
- A working kit list; "Request a quote" moves from `/contact` to the kit list flow (`quotePath` in `src/lib/site.ts`). Not started: "Add to kit list" still opens the sample kit list. It waits on the form destination decision below.

Still to do for the catalogue:

1. ~~Set the dev key in Vercel~~ Done for Preview and Development, 8 December 2026. Confirm it is ticked for Production too, while `main` is still the development site (`docs/deployment.md` > Catalogue).
2. **Production release of both endpoints** by the App team, then the production key and the switch (`docs/deployment.md` > Moving to the App's production API).
3. **Content**: only 3 of 936 items have a description long enough to be indexed, and the equipment page's introduction is still a placeholder. Every description written in the App becomes an indexable page at the next nightly refresh (`docs/catalogue-api.md` > Search engines).
4. **Home page**: "Hire the kit we use" still shows three sample cards. Blue Elephant chooses which items to feature; the API has no "featured" field today.

The team (`/about`, `/about/team`) is read from the same API, built 8 December 2026 and checked against the dev API (`docs/team-api.md`). Still to do:

1. **Departments and photos** in the App. At 20:37 UTC on 8 December 2026, 23 of 31 people had no department and 30 had no photo. The one photo sent was high resolution but landscape, not a cut-out (`docs/team-api.md` > Photos).
2. **The production key needs the team endpoint as well as the catalogue**, or the build fails with `403 endpoint_not_allowed`.
3. The open points in `docs/team-api.md`: a way to keep someone off the website, a scheduled data refresh, an order within departments, and the photo shape.

The website holds no portraits or clips of its own; the three stand-ins supplied on 7 December were removed on 8 December 2026.

## Launch

The checklist lives in `docs/deployment.md` > Before launch: custom domain, `SITE_URL`, `SITE_INDEXABLE=true`, sitemap complete, Node version aligned.

Decision needed: **the domain name.** Buying and pointing it early costs nothing and removes risk from launch week.

## How changes ship from here

1. Work happens on a branch; pushing it gives a private Vercel preview link to review.
2. The build runs the token build and the brand check; if the brand check fails, fix the cause.
3. Merge to `main` publishes production.

## Open decisions at a glance

| Decision | Blocks | Owner |
|---|---|---|
| Form destination (email service or App backend) | Phase 3 forms | Blue Elephant + App team |
| Legal copy author and approver | Phase 3 footer pages | Blue Elephant |
| Guides: first topics or park it | Phase 3 guides | Blue Elephant |
| App production API: release of both endpoints, a production key with both granted, its request limits | Merging #5 and going live on real data | App team |
| How much of the catalogue search engines are offered (today 2 of 936 items) | Equipment pages being found in search | Blue Elephant |
| Team: a "show on website" switch; order within departments; upright cut-out photos; the endpoint on the production key | The team page going live | Blue Elephant + App team |
| Which items the home page features | Home page equipment section | Blue Elephant |
| Domain name | Launch | Blue Elephant |
