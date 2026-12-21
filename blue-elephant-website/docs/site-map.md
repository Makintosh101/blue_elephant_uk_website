# Site map

Agreed with Blue Elephant on 30 November 2026, from the Miro page map plus eleven decisions. This is the structure every page is built to. Menu wording and addresses live in `brand/copy.json` > `navigation`.

## Top menu

Six links, in this order, then two buttons.

| Menu | Address | Sub-pages | Notes |
|---|---|---|---|
| Services | `/services` | `/services/audio`, `video`, `lighting`, `scenic`, `rigging`, `power`, `broadcast`, `development-innovation` | Eight services, one page each. Development & Innovation is not an equipment hire category |
| Markets | `/markets` | `/markets/corporate-conference`, `exhibition-trade-show`, `sports`, `fashion`, `brand-activation-product-launches`, `live-music`, `walk-through-experiences`, `virtual-production` | Eight markets, one page each. `virtual-production` is the page named Virtual & Hybrid Events: it kept its address when it was renamed on 21 December 2026 |
| Work | `/work` | `/work/<project>` | Filterable grid; one page per project, tagged by market and service |
| Venues | `/venues` | `/venues/<venue>` | Index explains the venue service offering and lists partners first, then other venues we have worked in; one page per venue with at least one job, listing the spaces used and the productions there. Page heading: Venue Services & Partners |
| Equipment hire | `/equipment` | `/equipment/<category>`, `/equipment/<category>/<item>`, `/equipment/kit-list`, `/equipment/ex-hire` | Catalogue from the App's API Backend, refreshed nightly. No prices, no login. Dry hire is trade only, and the pages say so. Ex-hire sales sits here, not in the top menu; nothing links to it until there is stock and a contact route. Nothing links to the kit list until it works |
| About | `/about` | `/about/team`, `/about/values` | `values` is "What's important to us", including sustainability and social commitments. The team comes from the App's API Backend, refreshed nightly, grouped by the App's departments; no email addresses |

Buttons: **Client login** (to the App, shown once its address is set) and **Request a quote**.

## Footer

Contact (`/contact`), Careers (`/careers`), Privacy (`/privacy`), Terms (`/terms`), Cookie policy (`/cookies`).

Contact is not in the top menu; it is reached from "Request a quote" and the footer.

## Built but hidden

Guides (`/guides`, `/guides/<article>`): built in phase 3, kept out of the menu and the sitemap until the first articles are written.

## Home page

Headline: the main slogan, "Your full service technical production partner." Beneath it: "Big capability. Boutique mentality." Then, from the wireframe: services, markets, what our clients say. The client quotes are held until each person has agreed to be named (`src/content/pages.ts` > `testimonials`).

## Rules

- Every page shares the same header and footer.
- Nothing is more than two clicks from the home page.
- A page is added to `src/app/sitemap.ts` only when its real content is in place.
