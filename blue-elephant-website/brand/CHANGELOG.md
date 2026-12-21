# Changelog

## Website copy (21 December 2026)

From the editorial handover "Blue Elephant | Website copy".

- `copy.json` > `brand.sectors`: "Virtual Production" is now "Virtual & Hybrid Events". Its page keeps the address `/markets/virtual-production`.
- `copy.json` > `capability`: the 2025 figures are replaced by three for 2026 under the title "2026 in numbers". All three are held (`status` is not `ok`), so none is shown; `SloganBand` then shows the slogan and the promises on their own.
- `copy.json`: new `promise-details` (the sentence that explains each promise), `contact` (email addresses, telephone, address), actions `talk` and `browse-trade`, and `site.promises-title`.
- "Add to kit list" is no longer on equipment cards or item pages; it returns when the kit list works. The label stays in `actions`.
- "Client login" is shown only when `NEXT_PUBLIC_APP_LOGIN_URL` is set.
- Cards can carry a line of text (`Card.text`, styled by `.card-text`); project cards show the project's summary.

## Team from the App (8 December 2026)

- The three stand-in portraits and video clips in `public/media/team/` were removed. A person shows the photo the App sends, or their initials.
- `People` is filled from the App's team API. The job title and the one line are optional, a person without a photo shows initials, and people with no department follow the departments as a group with no heading.
- Voice guideline: names and job titles are held in the App; the one line is added in `src/content/team.ts`; email addresses are not shown.

## 0.9.1 Staff portraits and team

- Added `photo.*` tokens and grouped `People` by department, with cut-out portraits on the grid and optional video on hover or tap.
- Added team photo and video guidance to the foundations and voice guidelines.

## 0.7.1 Development & Innovation

- `copy.json`: new eighth discipline, `Development & Innovation`, in `brand.disciplines`. It is a service, with a page at `/services/development-innovation`, but not an equipment hire category.

## 0.7.0 Dimension line

- `DimensionLine` carries the page label across the top of every hero. On the home page it is visible over the showreel before the headline types in.
- New token `layout.dimension-tick` sets the end tick height. The [foundations guideline](guidelines/01-foundations.md#dimension-line) covers use on page heroes, covers and section openers.

## 0.6.3 Share card

- New asset `public/brand/og.png` (1200 × 630): the white-name logo on the darkest surface with the full-strength slide grid, used as the default share image for social links and AI citation cards. Generated from tokens; regenerate if the logo or dark surface changes.

## 0.6.2 Favicon marks

- New logo assets in `public/brand/`: `icon.png` (the elephant mark alone, square, for browser tabs) and `icon-dev.png` (the same mark in `color.state.danger` red, shown only on pre-launch deployments so development tabs are unmistakable; never used publicly).

## 0.6.1 Holding page wording

- `copy.json`: new `holding.*` section — the title, body line, button label and contact details for the temporary holding page served on the live domain until launch (`holding/`).

## 0.6.0 Moved into the website project

- The brand pack now lives in the website repository under `brand/`. The token build is `brand/build.mjs` (Node), run with `npm run tokens`; the Python build is retired.
- New layout tokens for the site: `layout.logo-width`, `layout.logo-width-mobile`, `layout.header-height`, `layout.column-min`.
- Site map agreed (see `docs/site-map.md`): top menu is Services, Markets, Work, Venues, Equipment hire, About; seven services and eight markets in `brand.disciplines` and `brand.sectors`; footer menu added. New token `layout.breakpoint-nav`.
- `copy.json`: the main menu now carries each page address; new `site.*` wording for the website; new actions `client-login`, `menu`, `skip`.

## 0.5.0 Headings in capitals

- All heading styles (display-xl to h4) are now capitals, via a new `case` part on every type style.
- Heading sizes reduced (large by 14%, small by 8%) and tracking opened up to suit capitals.
- Logo section of the guide shows the close pair on light, dark and the white plate on Electric; grid section lists the cell size per medium.
- Not yet rolled out: the website pages, slide and quote layouts still show sentence-case headings.

## 0.4.0 Headings in IBM Plex Sans

- All headings and big numbers are now IBM Plex Sans SemiBold (600). Space Grotesk is no longer used anywhere.
- `font.family.display` now points to IBM Plex Sans. Display, h1, h2 and stat styles drop from Bold to SemiBold, with slightly looser tracking and line height to suit the new letterforms.
- Only two font families to load: IBM Plex Sans and IBM Plex Mono.

## 0.3.1 One grid per medium

- New tokens `grid.slide-columns` (32) and `grid.page-columns` (16). Every slide uses the same 32 by 18 cell grid; every A4 page uses 16 cells across.
- The grid starts at the sheet edge on all layouts. Fixes slides whose grid was a different size from the photo covers.

## 0.3.0 Logo: close pair

- The logo is now the close pair on every background: Electric `#1F5BFF` left, Electric Deep `#1746C7` right. The name is Ink on light backgrounds and white on dark ones, photos and video.
- On the Electric background the logo sits on a white plate (`logo.on-brand.plate`), because one of its two blues is Electric.
- Retired: the strong pair, the lighter on-dark pair and the core colour `logo-deep` `#0B2A9A` (removed from the tokens).
- Working files `be-logo-close-ink.png` and `be-logo-close-white.png` added to `assets/logo/working/`.
- Still in review: the fix on Electric, name lettering, slogan version, sizes and clear space, offset shadow size.

## 0.2.1 Slogans

- Main slogan is now "Your full service technical production partner." (`brand.slogan`, with `brand.slogan-lines` for a two-line setting).
- "Big capability. Boutique mentality." is the secondary slogan (`brand.secondary-slogan`, `brand.secondary-slogan-parts`), always two statements on two lines.
- Removed `brand.descriptor` and `brand.slogan-parts`; the descriptor wording is now the main slogan.

## 0.2.0 Logo colours

- Approved: the split elephant in the strong pair. Electric and Logo Deep on light backgrounds; Sky and Electric on dark; all white or all Ink as one-colour versions.
- New core colour `logo-deep` `#0B2A9A`, reserved for the logo.
- New `logo.*` token group and a logo section in the foundations guideline.
- Capability figures all carry a unit label (tonnes, assets, staff days).
- Still in review: name lettering, slogan version, sizes and clear space, offset shadow size.

## 0.1.0 Foundations draft

- Central variables in `tokens/tokens.json`: colour (core and by job), fonts, type styles, space, layout, shape, shadows, grid and rub-out effect, motion, interaction states, layers, slide theme slots.
- Central wording in `content/copy.json`: brand lines, capability figures, promises, action labels, navigation, label patterns, legal lines, number formats.
- `tokens/build.py` generates CSS variables, a resolved JSON for non-web tools, and a script file for the guide.
- `css/core.css`: base styles, type styles, surfaces, grid, shared interaction rules and preview controls.
- Guidelines: foundations, interaction, voice and copy.
- Live guide page at `guide/index.html`.

New in this version (not in the earlier page designs):

- Pressed state: elements with an offset shadow move 4px.
- Hover on an offset shadow now shortens the shadow as the element moves, so it reads as being pushed in.
- Text links thicken their underline on hover.
- Proposed `success` and `danger` colours.
