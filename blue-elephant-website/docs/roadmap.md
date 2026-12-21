# Roadmap

Agreed 30 November 2026. Where the website is, what comes next, and what each step is waiting on. Pair this with `docs/site-map.md` (the structure), `docs/deployment.md` (how it ships) and `AGENTS.md` (the rules).

## Where we are

Phases 1 and 2 are done, and the site map is fully built: every agreed address has a real page (40 pages) on the development site at https://blueelephantukwebsite.vercel.app, with SAMPLE content and `noindex` on every page. The real domain serves a holding page and its DNS is managed in Vercel (`docs/deployment.md`). Favicons, the share card and Organization/WebSite structured data are in place. Pushes to `main` publish automatically; every branch gets a private preview.

## Status on 8 December 2026

The equipment catalogue and the team are connected to the App's API and checked against its **dev** system. The work is in pull request #5 (`feature/equipment-catalogue`). On 8 December it was **not merged**: the plan was to merge it once the App's production API was ready, so both would go to `main` together, and until then the development site showed the sample equipment and team pages. **Blue Elephant merged it on 21 December 2026**, ahead of the production API, to review the supplied copy on the development site (see Status on 21 December 2026). The development site therefore reads the App's dev system, or the supplied files if the address and key are not set for Production in Vercel.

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

## Status on 21 December 2026

Blue Elephant supplied the website copy (the editorial handover "Blue Elephant | Website copy"). It was added on `feature/equipment-catalogue`, on top of the catalogue and team work above, and merged to `main` with it the same day so the copy could be reviewed on the development site. Page wording is in `src/content/pages.ts`; shared wording is in `brand/copy.json`. The copy was handed over as proposed for review, so every page keeps its `noindex` and stays out of the sitemap until it is signed off.

Done:

- Home, Services and the eight service pages, Markets and the eight market pages, Work, Venues, Equipment hire, About, Team, What's important to us, Contact and Careers carry the supplied copy. No page in the menus shows a placeholder except the three legal pages.
- "Virtual Production" is now "Virtual & Hybrid Events", at the same address, with its "Ways to join and watch" block.
- Three featured case studies lead the home page and the work page: Profound (rewritten as an article), Davis Cup and Dior Sauvage (both new, at `/work/davis-cup` and `/work/dior-sauvage`). The four sample work cards are gone.
- Service and market pages show only the work that carries their tag, and the featured equipment for that service; a block with nothing in it is left out. Featured equipment links to its catalogue record and is shown only while the catalogue holds that record (the App's dev catalogue holds Audio only, so the two Video racks do not appear there).
- Dry hire is described as trade only on the equipment page and on every item page, with the hire desk address.
- Hidden until they work or have content: "Add to kit list", the link to Ex-hire sales, and "Client login" while `NEXT_PUBLIC_APP_LOGIN_URL` is unset.

Held, written but not shown, until Blue Elephant confirms each:

| Held | Switch |
|---|---|
| Three named client quotes on the home page | `testimonials.confirmed` in `src/content/pages.ts`, once each person agrees to be named |
| "2026 in numbers" (707 jobs, 32,495 inventory items, 302,924 equipment scans in and out) | Each figure's `status` in `brand/copy.json` > `capability`, set to `ok` |
| The Careers "Getting in touch" section | `careers.invitation.confirmed` in `src/content/pages.ts`, once there is an inbox or application link |

Still missing:

- **Privacy, Terms and Cookie policy text.** The three pages still show the placeholder.
- **Photographs.** Davis Cup has none; Dior Sauvage has the two exterior photographs only; Profound has no tunnel photographs; the Will Kemp headshot for the Profound byline is not in the repository. Service, market, About and values pages still share the same few stock-style images beside their text.
- **Office hours and a reply time** for the contact page, which works without them.
- **Forms still do not send**, and the Work filter buttons do nothing (decision 1 below).
- Facts the handover asks Blue Elephant to confirm before sign-off: the 2021 move date and the 15,000 sq ft figure on About, the Davis Cup edition and date, the rooms used for Dior Sauvage, and the carpet changeover date on the values page.
- The handover writes the main slogan as "full-service"; `brand/copy.json` and the brand guideline have "full service". Not changed: it is a brand decision, and it also feeds the holding page.

Unlinked scaffolding that still holds sample text, reachable only by typing the address: `/guides`, `/guides/example`, `/work/example`, `/venues/example`, `/equipment/kit-list`, `/equipment/ex-hire`.

## Phase 3 — real content

The templates do not change; the sample content does.

Build work:

- ~~Build the three missing pages: `/about/team`, `/about/values`, and `/guides` with `/guides/<article>`~~ Done, 3 December 2026 (guides stay out of the menu and sitemap until articles exist).
- ~~Replace `src/content/sample.ts` with real content files.~~ Done for the pages in the menus, 21 December 2026 (`src/content/pages.ts`). `sample.ts` keeps the service, market and photo lists and the remaining sample content: kit list, sandbox team, guides.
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
- A working kit list; "Request a quote" moves from `/contact` to the kit list flow (`quotePath` in `src/lib/site.ts`). Not started. "Add to kit list" was taken off the equipment cards and item pages on 21 December 2026 until the kit list works, and nothing links to `/equipment/kit-list`. It waits on the form destination decision below.

Still to do for the catalogue:

1. ~~Set the dev key in Vercel~~ Done for Preview and Development, 8 December 2026. Confirm it is ticked for Production too, while `main` is still the development site (`docs/deployment.md` > Catalogue).
2. **Production release of both endpoints** by the App team, then the production key and the switch (`docs/deployment.md` > Moving to the App's production API).
3. **Content**: only 3 of 936 items have a description long enough to be indexed. Every description written in the App becomes an indexable page at the next nightly refresh (`docs/catalogue-api.md` > Search engines).
4. **Home page**: "Equipment for trade hire" features the three racks Blue Elephant suggested for the first release, each linked to its catalogue record (`products` in `src/content/sample.ts`). To confirm; one Video rack gives way to a lighting item once a suitable record and picture exist. The API has no "featured" field today.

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
| App production API: release of both endpoints, a production key with both granted, its request limits | Going live on real data (#5 itself was merged on 21 December 2026, reading the dev system) | App team |
| How much of the catalogue search engines are offered (today 2 of 936 items) | Equipment pages being found in search | Blue Elephant |
| Team: a "show on website" switch; order within departments; upright cut-out photos; the endpoint on the production key | The team page going live | Blue Elephant + App team |
| Which items the home page features | Home page equipment section | Blue Elephant |
| Domain name | Launch | Blue Elephant |
