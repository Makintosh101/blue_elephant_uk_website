# Roadmap

Agreed 30 November 2026. Where the website is, what comes next, and what each step is waiting on. Pair this with `docs/site-map.md` (the structure), `docs/deployment.md` (how it ships) and `AGENTS.md` (the rules).

## Where we are

Phases 1 and 2 are done, and the site map is fully built: every agreed address has a real page (40 pages) on the development site at https://blueelephantukwebsite.vercel.app, with SAMPLE content and `noindex` on every page. The real domain serves a holding page and its DNS is managed in Vercel (`docs/deployment.md`). Favicons, the share card and Organization/WebSite structured data are in place. Pushes to `main` publish automatically; every branch gets a private preview.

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
| Copy for the seven service pages and eight market pages | `/services/*`, `/markets/*` |
| Real projects: name, client (with the client's permission — never invented), photos, market and service tags | `/work/*` |
| Partner venue list and the venue services offer | `/venues/*` |
| Team names, roles and photos; values and sustainability commitments | `/about/*` |
| Privacy, terms and cookie policy text; careers information | footer pages |
| Licensed photography, with alt text | everywhere |

Anything not yet supplied appears on the page as `[IN SQUARE BRACKETS, CAPITALS]`, per `AGENTS.md`.

Decisions needed before phase 3 starts:

1. **Form destination.** Where do contact and quote submissions go: an email service or the App's backend? This is the one place a new dependency may be justified; decide before building. Spam protection is decided with it: a honeypot field and server-side validation first, and Cloudflare Turnstile (cookieless) if a challenge proves necessary — never Google reCAPTCHA, which would force a consent banner.
2. **Legal text.** Who writes and approves privacy, terms and cookies.
3. **Guides.** First topics, or park the section.

## Phase 4 — catalogue and kit list

- The equipment catalogue is read from the App's API Backend by the server only, with a read-only key from the environment (`CATALOGUE_API_URL`, `CATALOGUE_API_KEY`), cached for 24 hours. Never from the browser; no prices on the website.
- A working kit list; "Request a quote" moves from `/contact` to the kit list flow (`quotePath` in `src/lib/site.ts`).
- Catalogue pages join the sitemap automatically.

Waiting on the App team: the endpoint, a read-only key, and an agreed response shape. The draft contract both sides build to is `docs/catalogue-api.md`; the next step is a **sample response from the backend developer** so the website side can be built and tested against it before the real API is live.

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
| Catalogue API shape, key and sample response | Phase 4 | App team |
| Domain name | Launch | Blue Elephant |
