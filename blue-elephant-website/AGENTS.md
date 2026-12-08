# Instructions for AI tools and developers

Read this file first. It applies to every change in this repository: the Blue Elephant public website.

## What this project is

- The public, client-facing website. Next.js (App Router) and TypeScript, deployed on Vercel from the `main` branch.
- It is NOT the App. The App is a separate client portal and internal tool on Google Cloud (API Backend, Auth Backend, App Front End). Do not add login, accounts or sessions here. The website only links to the App's login page (`appLoginUrl` in `src/lib/site.ts`).
- The equipment catalogue and the team are read from the App's API Backend by the server only (`src/lib/integrations-api.ts`), with a read-only key from the environment, and refreshed together once a night (`docs/deployment.md` > Nightly refresh). Never call that API from browser code and never expose the key. Prices are not shown on the website, and neither are staff email addresses. The contracts are `docs/catalogue-api.md` and `docs/team-api.md`.

## The three rules

1. **Never write a raw value.** Every colour, font, size, space, radius, shadow, timing and state behaviour comes from `brand/tokens.json`, used in CSS as `var(--be-<group>-<name>)`. If a value you need is missing, add a token, run `npm run tokens`, then use it.
2. **Never type shared wording.** Slogans, promises, figures, button labels, menu items and legal lines come from `brand/copy.json`, imported through `src/lib/brand.ts`. Components never import the JSON directly.
3. **Never invent a state.** Hover, press, focus, disabled and selected behave the same on every component. They are implemented once in `src/styles/core.css` and described in `brand/guidelines/02-interaction.md`.

`npm run check:brand` enforces rules 1 and 2 for colours, fonts and wording, and runs before every build. Do not weaken or bypass it; fix the cause.

## Where things go

| You are changing | File |
|---|---|
| A design value | `brand/tokens.json`, then `npm run tokens` |
| Shared wording or the main menu | `brand/copy.json` |
| A font family | `brand/tokens.json` AND `src/app/fonts.ts` |
| A reusable piece of interface | `src/components/` |
| A page | `src/app/<address>/page.tsx` |
| Layout styles | `src/styles/site.css` (tokens only) |
| Environment settings | `.env.example`, `src/lib/site.ts` |
| How catalogue data is addressed, redirected or indexed | `src/lib/catalogue.ts` (rules, no fetching), then `test/catalogue.test.tsx` |
| How the team is grouped or which photo is used | `src/lib/team.ts` (rules, no fetching), then `test/team.test.tsx` |
| A person's one-line description, portrait or video clip | `src/content/team.ts`. Who appears, names, titles and departments are set in the App, never here |
| The holding page on the live domain | `holding/build.mjs`, then `node holding/build.mjs` |

Generated files, never edited by hand: `src/styles/generated/tokens.css`, `brand/generated/tokens.resolved.json`, `holding/index.html`, `holding/coming-soon/index.html`.

For slides, documents and email, use `brand/generated/tokens.resolved.json`: the `office.*` entries for theme colours and the `pt` value inside each `type.*` entry.

## How to build pages

- Phone first. Every component must work at 360px wide and scale up; check 360, 390, 768, 1024, 1280, 1440 and 1920.
- Content sits in `.wrap`, which caps at `layout.content-max` and centres. Backgrounds run edge to edge.
- Prefer server components. Add `'use client'` only for real interaction, and keep that component small.
- Every page sets its own `metadata` with a `title` and `alternates.canonical`. One `<h1>` per page, headings in order.
- Placeholder or unfinished pages set `robots: { index: false }` and stay out of `src/app/sitemap.ts`.
- Minimum touch target 44px. Every image has `alt` text and explicit `width` and `height`.
- Write heading text in sentence case; the type styles capitalise it.
- No new dependencies without a clear reason. No CSS framework: the design system is `tokens.css` plus `core.css`.

## Token groups

- `color.core.*` raw palette. Prefer the semantic groups below; use core only when defining a new semantic token.
- `color.text.*`, `color.surface.*`, `color.border.*`, `color.action.*`, `color.state.*` semantic colours by job.
- `font.*`, `type.*` families, weights and the named type styles. Each type style has a fluid web `size` and a fixed `pt`.
- `space.*` the spacing scale (4px base). `layout.*` gutters, section padding, measure, control heights, breakpoints.
- `shape.*` radius and borders. `shadow.*` hard offset shadows.
- `grid.*` the drafting grid and the pointer rub-out effect.
- `motion.*` durations and easing. `interaction.*` shared state values. `layer.*` z-index. `office.*` slide theme slots.

## Hard rules (check your output against these)

**Colour**
- Electric `#1F5BFF` is the only action colour. One primary action per screen or slide.
- Amber is never decoration. It marks New, selected, focus and warnings only.
- Sky and Mist are for dark surfaces only. On light surfaces use Electric Deep for links and labels.
- Use only the pairings listed in `brand/guidelines/01-foundations.md`. Text must reach 4.5:1 contrast.

**Logo**
- The elephant is always the close pair: Electric left, Electric Deep right (`logo.*`). The name is Ink on light backgrounds and white on dark ones, photos and video.
- Never put the elephant straight on Electric. There, use the on-light logo on a white plate (`logo.on-brand.plate`).
- Never recolour the logo any other way. One colour (all white or all Ink) is a fallback for single-colour reproduction only.

**Type**
- IBM Plex Sans for everything: SemiBold (600) for headings and big numbers, never Bold; Regular to SemiBold for text and controls. Do not use Space Grotesk. IBM Plex Mono for data only: prices, weights, counts, references, section labels.
- All headings are set in capitals (`type.*.case`). Statement headlines keep their full stop ("BIG CAPABILITY."). Body text, buttons and navigation stay in sentence case. Labels are uppercase mono.
- On the web, write heading text in sentence case and let the style capitalise it. In slides, documents and email, type the capitals.
- Body text is never smaller than 16px on screen or 9pt in print.

**Shape and depth**
- One radius: 2px. No pills, no circles except call-out markers.
- Shadows are hard offsets with no blur. Only clickable things and featured images get one.
- The grid is full strength on hero and cover moments, faint behind content, absent behind dense tables.

**Interaction**
- Minimum hit target 44px.
- Filled controls darken on hover. Elements with an offset shadow move 2px toward it on hover and 4px when pressed.
- Focus is a 3px Amber outline, 3px offset, on every surface.
- All state changes take 150ms. No motion when the visitor prefers reduced motion.

**Words**
- Use the button labels in `brand/copy.json` `actions` exactly.
- Money: `£1,234.56`. Rates: `£249.60 /day`. Weight: `86.45 kg`. Big numbers: `182,000`, never `182k`.
- Content that has not been supplied is written `[IN SQUARE BRACKETS, CAPITALS]`. Never invent client names, project names, statistics or testimonials.

## When something is missing

Add it centrally, then use it. A new colour job goes in `color.*` as a semantic token that references a core colour. A new repeated phrase goes in `brand/copy.json`. Record the addition in `brand/CHANGELOG.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
