# Blue Elephant website

The public, client-facing website for Blue Elephant. It is separate from the App (the client portal and internal tool on Google Cloud): the website links to the App for login and reads the equipment catalogue and the team from the App's API Backend once a night.

Built with Next.js and TypeScript, hosted on Vercel. All design values and shared wording come from two files in `brand/`.

## Status

In build. Live and working: the full page set from `docs/site-map.md` on the development site at https://blueelephantukwebsite.vercel.app, with `noindex` on every page until launch. Since 21 December 2026 the pages carry the copy Blue Elephant supplied that day (`src/content/pages.ts`); what is still held back or missing is in `docs/roadmap.md` > Status on 21 December 2026. The equipment catalogue is connected (phase 4): `/equipment`, a page per category and a page per item are built from the App's API Backend. The team on `/about` and `/about/team` is read from the same API. Both are refreshed together once a night. The real domain `www.blueelephantuk.com` serves a holding page (`holding/`) and its DNS is managed in Vercel. Favicons, the share card and the Organization/WebSite structured data are in place.

Not done yet: the legal pages' text and sign-off of the supplied copy (phase 3), the move to the App's production API (`docs/deployment.md` > Moving to the App's production API), a working kit list, and forms that send. Where each part stands is in `docs/roadmap.md` > Status. Forms and the Work filters are for show. The plan is `docs/roadmap.md`; deployment and the launch checklist are `docs/deployment.md`.

## Start in a Codespace

1. On the repository page choose **Code > Codespaces > Create codespace on main**. The Codespace installs everything on first start.
2. In the Codespace terminal:

   ```bash
   cp .env.example .env.local
   npm run dev
   ```

3. Open the forwarded port 3000 when prompted. The site reloads as you edit.

The project-page preview is at `/work/example`. VS Code's integrated browser may use `127.0.0.1` instead of `localhost`; this address is allowed in `next.config.ts` for development so live reload works there too.

Seven populated project pages are linked from `/work`: Profound London, COP28, Zuffa Boxing, Xerocon, FIRST Tech Challenge UK, monday.com and UTS London. Their copy is curated from the supplied ZIPs in [src/content/projects.ts](src/content/projects.ts); selected photos are resized, orientation-corrected WebPs in `public/media/projects/`. Internal sources and permission records are not included. This is a reviewed content snapshot, not an automatic ZIP sync.

Project sections appear only when populated. In the project record, add `feedback` entries with `text` (the approved quote) and `who` (its public attribution); entries missing either are not shown. Omit these fields when not available. Empty photo galleries and technical sections are also hidden, as are blank or `[PLACEHOLDER]` client and audience facts. When equipment figures need a qualification (for example, quantities allocated rather than delivered), add it as `equipmentNote`; it appears under the equipment table.

### Main photo

Each project's main photo is used on its card (the Work page and "More productions") and behind its page title. Choose it in the Drive brief by writing **Yes** in the photo table's **Hero** column for exactly one photo; `npm run projects:check-zip` reports which one is selected and flags none or more than one. On the website, add `main: true` to that photo in `src/content/projects.ts`. If no photo is marked, the first photo is used. The gallery keeps its listed order either way.

Cards crop the photo to 16:10 and the page header crops it to the width of the screen, both from the centre, so choose a landscape photo whose subject sits near the middle, at least 1800 px wide. A project without a photo shows the brand grid on its card until one is added.

### Venues

Venue pages are built from real jobs, so they never need a hand-kept list of productions. Venues come from the Drive venue and room register and live in [src/content/venues.ts](src/content/venues.ts):

- **A venue** has a `slug`, `name` and `city`, plus its named `spaces` (rooms or areas, each with an `id`). Add `relationship` only once the venue's own designation for us (for example "Accredited supplier") is confirmed, with a link to the source where there is one. Venues with a relationship are listed first, as Venue partners.
- **A case study** links to its venue with `venueSlug`, and to the rooms it used with `spaces` (the space ids), in `src/content/projects.ts`. Its page then links to the venue and names the space, and the venue page lists it under that space.
- **A job without a case study** is added to the venue's `credits` with a `title`, `date` and `spaces`, plus optional `text`, `credits` (creative credits) and `photos`. Credits without a space appear under "Also at this venue".

A venue page appears only once it has at least one job, and a space is listed only once a job used it, so the register can hold every room in advance. Unlisted venues still show on case studies as plain text. A venue's card and header use the credit photo marked `main: true`; failing that, the main photo of its first case study that has one, then its first credit photo. Venue photos go in `public/media/venues/<slug>/`.

### Equipment catalogue

The equipment pages are built from the App's catalogue API by the server ([src/lib/catalogue-api.ts](src/lib/catalogue-api.ts)); the rules for addresses, redirects and the sitemap are in [src/lib/catalogue.ts](src/lib/catalogue.ts). The contract and what was delivered are in `docs/catalogue-api.md`.

- **Local work needs no key.** With `CATALOGUE_API_URL` and `CATALOGUE_API_KEY` empty in `.env.local`, the site uses the file Blue Elephant supplied, [src/content/catalogue-fixture.json](src/content/catalogue-fixture.json): all 936 production items as built on 7 December 2026. It is shown without pictures, because that file's image addresses are not live. Do not edit the file; replace it whole when Blue Elephant sends a newer one.
- **To see live data and pictures**, put the dev address and a dev key in `.env.local` (see `.env.example`), or add them as Codespaces secrets with the same two names and open a new terminal. Never commit a key. Dev holds one category (Audio, 119 items).
- Pages show only what the catalogue holds: an item with no picture, description or specification simply has no such block. Nothing is invented, and no price is ever shown.
- An item page is offered to search engines only when its description reaches 160 characters. Writing a description in the App is what makes a page indexable; nothing changes here.

### Team

The people on `/about` and `/about/team` come from the App's team API ([src/lib/team-api.ts](src/lib/team-api.ts)), with the same key as the catalogue; the rules are in [src/lib/team.ts](src/lib/team.ts) and the detail in `docs/team-api.md`.

- **Who appears, their names, job titles and departments are set in the App**, never here. Someone who leaves is gone from the page at the next nightly refresh. Email addresses are not shown.
- **Without a key** the site shows the six invented people Blue Elephant supplied ([src/content/team-fixture.json](src/content/team-fixture.json)).
- **A one-line description, or a portrait with its video clip**, is added per person in [src/content/team.ts](src/content/team.ts), under their full name exactly as the App has it. Files go in `public/media/team/`. An entry for someone the App no longer sends is ignored.
- A person with no photo shows their initials. A photo from the API fills the 4:5 frame, cropped from the centre, and is kept for an hour at most (`docs/team-api.md` > Photos).

### Project films

A project film plays on its page in an **Event film** section, between the brief and the photos. It is self-hosted (the site's security policy only allows same-origin media), never autoplays and downloads nothing but its poster until a visitor presses play. To add one:

1. Install `ffmpeg` (for example `sudo apt-get install ffmpeg` or `brew install ffmpeg`).
2. From this folder, encode the master film downloaded from Drive, giving the project slug and the poster frame time in seconds:

   ```bash
   npm run projects:film -- "/path/to/BE_COP28_Aftermovie_V3.mp4" cop28 40
   ```

   This writes `public/media/projects/<slug>/film.mp4` (1080p H.264, about 4 Mbps) and `film-poster.webp`, then prints the `film` entry to paste into the project in `src/content/projects.ts`. Replace `[FILM TITLE]`; the section stays hidden until the title is real.
3. When captions are ready, save them as WebVTT next to the film (for example `film.en.vtt`) and add `captions: '/media/projects/<slug>/film.en.vtt'`. They are offered as the default English track.

A one-minute film is about 30 MB. If many projects get films, move them to Git LFS or a video host rather than growing the repository.

Project and venue pages remain `noindex` and outside the sitemap. Before publishing, complete media permissions, photo credits, catalogue matching and content sign-off. **Noindex is not access control:** these routes and images would be reachable if deployed. Keep review deployments protected until publication approval.

## Publish on Vercel

This is done; the project is live at https://blueelephantukwebsite.vercel.app. The full setup, the CLI commands for checking and changing it, and the launch checklist are in `docs/deployment.md`. The short version:

1. In Vercel choose **Add New > Project** and import the GitHub repository. Set **Root Directory** to `blue-elephant-website` and check the **Framework Preset** says Next.js, not "Other".
2. Under **Settings > Environment Variables** add the values from `.env.example`. Keep `SITE_INDEXABLE` set to `false` until launch.
3. Every push to `main` now publishes the live site. Every other branch and pull request gets its own private preview link.

## Everyday changes

| I want to change | Edit | Then |
|---|---|---|
| A colour, size, spacing, shadow or grid value | `brand/tokens.json` | `npm run tokens` (automatic on `dev` and `build`) |
| A slogan, button label, menu item or legal line | `brand/copy.json` | Nothing; pages read it directly |
| The heading or body font | `brand/tokens.json` and `src/app/fonts.ts` | Both, because a font must be loaded before it is used |
| The header or footer | `src/components/SiteHeader.tsx`, `SiteFooter.tsx` | |
| A page | `src/app/<address>/page.tsx` | |
| Page layout styles | `src/styles/site.css` | Use tokens only |

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site locally with live reload |
| `npm run build` | Builds the site exactly as Vercel will. Runs the token build and the brand check first |
| `npm run tokens` | Regenerates `src/styles/generated/tokens.css` and `brand/generated/tokens.resolved.json` |
| `npm run check:brand` | Fails if a colour, font or piece of shared wording is typed into the code |
| `npm run typecheck` | Checks the TypeScript without building |
| `npm run projects:check-zip -- <archive.zip> <project-slug>` | Read-only check of one project folder in a ZIP; no files are extracted or published |
| `node --test test/projects.test.mjs` | Checks the project and venue pages, media, links between them and noindex safeguards against the local server on port 3000 |
| `npx tsx --tsconfig test/tsconfig.json --test test/project-sections.test.tsx` | Checks that optional sections disappear and reappear with their content, and that every venue and space a project names exists |
| `npx tsx --tsconfig test/tsconfig.json --test test/pages.test.tsx` | Checks that every service and market has its copy, that related work follows the real tags, and that held content stays off the pages |
| `npx tsx --tsconfig test/tsconfig.json --test test/catalogue.test.tsx` | Checks the catalogue rules (addresses, redirects, sitemap, the price guard) and the category and item templates against the supplied sample |
| `npx tsx --tsconfig test/tsconfig.json --test test/team.test.tsx` | Checks the team rules (grouping, order, no email addresses, photos) and the People section against the supplied sample |
| `node --test test/equipment.test.mjs` | Checks the equipment pages, their metadata, the sitemap and the permanent redirects against the local server on port 3000 |
| `node --test test/refresh.test.mjs` | Checks that the nightly refresh address refuses callers without the secret, against the local server on port 3000 |
| `npx tsx --tsconfig sandbox/tsconfig.json sandbox/build.tsx` | Builds the design sandbox: every page template in one clickable page at `sandbox/out/index.html` |
| `npx tsx --tsconfig test/tsconfig.json test/render.tsx` | Renders the pages to plain HTML in `test/out/` for a quick visual check |

## Folder map

```
brand/                    The design system's source of truth
  tokens.json             EDIT. Every design value
  copy.json               EDIT. Every piece of shared wording, and the main menu
  build.mjs               Generates the CSS variables from tokens.json
  guidelines/             The written brand rules
  generated/              GENERATED. Resolved values for slides, documents and email
public/brand/             Logo files, favicons and the share card
docs/                     The plan: site-map, roadmap, deployment, catalogue and team API notes
holding/                  The holding page on the live domain until launch (build.mjs generates it)
scripts/check-brand.mjs   The automatic brand check
src/app/                  Pages. One folder per address
src/components/           Header, footer, buttons, logo, and the page sections (sections.tsx)
src/templates/pages.tsx   The page templates, assembled from sections
src/content/pages.ts      The wording of each page, as supplied by Blue Elephant, with the parts held until confirmed
src/content/sample.ts     The service, market and photo lists, plus what is still SAMPLE content: kit list, sandbox team, guides
src/content/projects.ts   Case studies curated from the Drive project briefs
src/content/venues.ts     Venues, their spaces and jobs without a case study, from the Drive venue register
src/content/catalogue-fixture.json  The catalogue file Blue Elephant supplied, used when no API key is set
src/content/team-fixture.json       The team sample Blue Elephant supplied (invented people), used when no API key is set
src/content/team.ts       What the website adds to a person: one-line description, portrait and video clip
sandbox/                  Builds the clickable design sandbox from the real templates
src/lib/brand.ts          The only door into brand/copy.json for components
src/lib/integrations-api.ts  The one door to the App's API: key, cache, waits and errors. Server only
src/lib/catalogue.ts      The catalogue rules: addresses, redirects, what is indexable
src/lib/catalogue-api.ts  Reads the catalogue API. Server only
src/lib/team.ts           The team rules: grouping, order, which photo is used
src/lib/team-api.ts       Reads the team API. Server only
src/lib/site.ts           Settings read from the environment
src/styles/core.css       Shared brand styles: type, surfaces, grid, buttons, interaction rules
src/styles/site.css       Site layout
src/styles/generated/     GENERATED. Do not edit
test/                     Tests, the supplied catalogue sample (fixtures/), and the plain-HTML render for visual checks
AGENTS.md                 Rules for AI tools working in this repository. Read first
```

## Search engines

The site asks search engines not to index it until `SITE_INDEXABLE=true` is set on the Production environment in Vercel. Preview links are never indexable. Placeholder pages are marked `noindex` and are left out of the sitemap; add a page to `src/app/sitemap.ts` when its real content is in place. Catalogue pages add themselves: every category, and each item once its description reaches 160 characters.
