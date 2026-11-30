# Blue Elephant website

The public, client-facing website for Blue Elephant. It is separate from the App (the client portal and internal tool on Google Cloud): the website links to the App for login and, from phase 4, reads the equipment catalogue from the App's API Backend once a day.

Built with Next.js and TypeScript, hosted on Vercel. All design values and shared wording come from two files in `brand/`.

## Status

Design preview. What is here: the project setup, the brand pack as the design system, the header, footer and phone bottom bar, the home page with its intro, and every page template wired to a real address and filled with SAMPLE content (`src/content/sample.ts`). Every page asks search engines not to index it.

Not done yet: real content, the catalogue connection to the App's API Backend, a working kit list, and forms that send. Forms and filters are for show.

**This project has never been installed or built.** It was written without access to the package registry, so `npm install`, `npm run typecheck` and `npm run build` have not been run. The token build, the brand check, the page layouts at phone and desktop sizes and the home page intro were tested by rendering the real components to plain HTML. Expect to fix a few small things on the first build; see "First build" below.

## First build

Run these in the Codespace, in order, and fix anything reported before pushing to `main`:

```bash
npm install          # creates package-lock.json; commit it
npm run typecheck    # TypeScript errors, if any, show here first
npm run build        # the exact build Vercel will run
npm run dev          # then look at the site
```

Things most likely to need a small fix: a TypeScript type the checker is stricter about than expected, and the font setup in `src/app/fonts.ts` if a weight name differs. Paste any error to your AI tool together with `AGENTS.md`.

## Start in a Codespace

1. Create a new **private** repository on GitHub and push this folder to it.
2. On the repository page choose **Code > Codespaces > Create codespace on main**. The Codespace installs everything on first start.
3. In the Codespace terminal:

   ```bash
   cp .env.example .env.local
   npm run dev
   ```

4. Open the forwarded port 3000 when prompted. The site reloads as you edit.
5. Commit the `package-lock.json` file that the first install creates.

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
public/brand/             Logo files
scripts/check-brand.mjs   The automatic brand check
src/app/                  Pages. One folder per address
src/components/           Header, footer, buttons, logo, and the page sections (sections.tsx)
src/templates/pages.tsx   The page templates, assembled from sections
src/content/sample.ts     SAMPLE content for the design sandbox; replaced by real content in phase 3
sandbox/                  Builds the clickable design sandbox from the real templates
src/lib/brand.ts          The only door into brand/copy.json for components
src/lib/site.ts           Settings read from the environment
src/styles/core.css       Shared brand styles: type, surfaces, grid, buttons, interaction rules
src/styles/site.css       Site layout
src/styles/generated/     GENERATED. Do not edit
test/                     Plain-HTML render for visual checks
AGENTS.md                 Rules for AI tools working in this repository. Read first
```

## Search engines

The site asks search engines not to index it until `SITE_INDEXABLE=true` is set on the Production environment in Vercel. Preview links are never indexable. Placeholder pages are marked `noindex` and are left out of the sitemap; add a page to `src/app/sitemap.ts` when its real content is in place.
