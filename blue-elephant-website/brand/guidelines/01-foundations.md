# 01 Foundations

The visual language is called **Plot**: a technical drawing sheet. Electric blue, ink, a drafting grid, numbered sections, monospaced data and hard offset shadows. Values live in `brand/tokens.json`; this page explains how to use them.

## Colour

### Core palette

| Token | Hex | Job |
|---|---|---|
| `color.core.electric` | `#1F5BFF` | Lead brand colour: actions, brand floods, offset shadows |
| `color.core.electric-deep` | `#1746C7` | Hover step for Electric; links and labels on light surfaces |
| `color.core.ink` | `#0A1024` | Text, borders, dark surfaces |
| `color.core.night` | `#05081A` | Darkest surface: hero, footer, video overlay |
| `color.core.sky` | `#8FB4FF` | Accent text and lines on dark surfaces only |
| `color.core.mist` | `#C9D6F5` | Secondary text on dark surfaces |
| `color.core.paper` | `#F4F6FB` | Light tinted surface |
| `color.core.line` | `#C9D2E3` | Subtle dividers on light surfaces |
| `color.core.slate` / `slate-strong` | `#475569` / `#334155` | Muted and secondary text on light surfaces |
| `color.core.amber` | `#FFB020` | New flags, focus, selected, warnings. Never decoration |


`success` and `danger` are proposed and not yet used in a design.

### Approved pairings

Use only these text and background combinations. All meet 4.5:1.

| Background | Text allowed |
|---|---|
| White, Paper | Ink, Slate Strong, Slate, Electric Deep |
| Electric | White only |
| Ink, Night | White, Mist, Sky |
| Amber | Ink only |
| Amber Tint | Amber Text, Ink |
| Sky Tint | Ink, Electric Deep |

Do not put Electric text on Ink or Night (it fails contrast); use Sky. Do not put Sky or Mist on light surfaces.

### Proportion

A page or slide is mostly white, paper or dark. Electric is the accent for actions and for one flood per page (a hero, a cover, a statement band). Amber should be a few small marks at most.

## Typography

| Family | Token | Use for |
|---|---|---|
| IBM Plex Sans, SemiBold | `font.family.display` | Headings, big numbers, product names |
| IBM Plex Sans, Regular to SemiBold | `font.family.body` | Paragraphs, buttons, navigation, forms |
| IBM Plex Mono | `font.family.mono` | Data only: prices, weights, counts, references, section labels |

One family, IBM Plex, does everything: Sans for reading and headings, Mono for data. Headings are SemiBold (600), never Bold. Both are free Google Fonts and available in Google Slides. Where they cannot load (email, PowerPoint without fonts installed), use `font.fallback.*`: Arial and Courier New.

### Type styles

Each style is one token under `type.*` with a fluid web size and a fixed point size for slides and documents.

| Style | Use | Web size | pt |
|---|---|---|---|
| `display-xl` | Hero headline, one per page | 48 to 116px | 88 |
| `display-l` | Statement bands, closing call to action | 42 to 104px | 66 |
| `h1` | Inner page titles | 38 to 64px | 44 |
| `h2` | Section headings | 32 to 54px | 32 |
| `h3` | Card and sub-section headings | 26px | 20 |
| `h4` | Product names, small headings | 19px | 14 |
| `stat` | Capability figures | 35 to 54px | 40 |
| `lede` | Intro sentence | 20px | 14 |
| `body` | Default text | 16px | 11 |
| `small` | Captions, legal | 14px | 9 |
| `control` | Buttons, navigation | 15px | 11 |
| `label` | Mono uppercase labels | 13px | 8 |
| `data`, `data-l` | Prices, weights, references | 14px, 24px | 10, 18 |

### Rules

- Display headings are tight: negative tracking and line height at or under 1. Body text is 1.55.
- All headings are set in capitals, from the largest display size down to card headings. They are slightly smaller and more openly spaced than sentence-case headings would be, because capitals take more room.
- Statement headlines keep a full stop: "BIG CAPABILITY." Section headings have none: "RECENT PRODUCTIONS".
- Body text, buttons, navigation and figures are never capitalised. Small mono labels are always capitals.
- Labels are uppercase mono with a slash between parts: `SHEET 02 / CATALOGUE`.
- Numbers in tables and stats use tabular numerals so columns line up.
- Outlined text (`.be-outline-text`) is for one large numeral or one word in a pair. Never for a paragraph or a heading that carries essential meaning on its own.
- Keep running text to about 52 characters a line (`layout.measure`).

## Space and layout

- Spacing uses the 4px scale in `space.*`. Do not use values between steps.
- Sections are full-bleed bands. Content sits inside the page gutter: `5vw` on desktop, `20px` on phones.
- Section padding is 88px top and bottom on desktop, 64px on phones.
- Breakpoints: 480, 760 (navigation collapses), 960 (two-column layouts stack), 1280.
- Anything tappable is at least 44px high. Standard controls are 48px, large 56px.

## Shape and depth

- **Radius:** 2px on everything. No pills. Circles only for call-out markers on photos.
- **Borders:** 1px Ink for cards, fields and tables; 1px Line for inner dividers; 2px Ink for the rule above a table or steps row.
- **Shadows:** hard offset, no blur, in Electric, Ink or White. Three sizes: 8, 10 and 16px. Reserved for clickable things and featured images. If everything has one, nothing stands out.

## The grid

The drafting grid is the signature. One cell size per medium, and the same size on every sheet of that medium:

| Medium | Cell size | Token |
|---|---|---|
| Website and portals | 48px (39px on phones) | `grid.cell`, `grid.cell-mobile` |
| Slides (16:9) | 1/32 of the slide width, so every slide is exactly 32 by 18 cells | `grid.slide-columns` |
| A4 documents | 1/16 of the page width, about 13mm | `grid.page-columns` |

The grid always starts at the top-left edge of the sheet, never at the edge of the text area. A photo cover, a blue cover and a dark slide in the same deck must line up cell for cell.

| Strength | Where | Token |
|---|---|---|
| Full | Hero, covers, statement bands, over video and duotone photos | `grid.line-on-dark`, `grid.line-on-brand` |
| Faint | Behind cards and content on Paper | `grid.line-on-light` |
| None | Behind dense content: tables, quote line items, long text | |

On pointer devices the grid can be rubbed out by the cursor (`grid.rub.*`): a small brush while moving, growing while still until the section is clear, then closing back in place. It is off for touch screens and reduced motion, and must never be needed to read content.

### Dimension line

The dimension line is a thin rule with a tick at each end and a mono label in the middle, like the line that carries a measurement on a technical drawing. It runs the full width of the content column at the top of every page hero and carries the page label.

The rule and ticks are one border thick (`shape.border`); the ticks are `layout.dimension-tick` tall. The whole mark takes the text colour of the surface it sits on.

Use one per page hero. It is a page-opening mark, not a general divider; do not use it between ordinary sections. On slides and documents it sits in the same place: across the top of covers and section openers.

## Imagery

### Staff portraits

Every staff photo on the website uses the same crop and the same frame, so photos taken years apart read as one set.

- **Shoot:** head and shoulders, facing the camera, plain white background, soft even light. Leave space above the head and at both sides; a landscape frame is fine.
- **Crop:** `photo.portrait-ratio` (4:5, upright). Eyes about a third of the way down, shoulders running out of the bottom edge.
- **File:** natural colour, 800 by 1000 pixels, with the background cut out (transparent), saved as WebP and named after the person (`firstname-surname.webp`) in `public/media/team/`. Check the cut-out on a strong colour before publishing: no white halo around the hair, no holes in white clothing.
- **Treatment:** natural colour on the grid, framed. The grid (half size, on `photo.background`, Paper) sits behind the person and never over them; the frame has a 1px Ink border and the Electric offset shadow (`photo.shadow`). No duotone or black and white. Shoot on plain white so the cut-out is clean.
- **Video (optional):** a short clip of the same person that plays over the still when the pointer passes over the card, or on a tap or click, in the manner of a motorsport driver line-up. It plays once, holds on the last frame, and resets when the pointer leaves or the card is tapped again. One clip plays at a time. With reduced motion switched on, pointing does nothing; a click still plays it.
  - **Film:** same session, camera position, framing, white background and light as the still, camera locked off on a tripod. The person starts in the pose of the still, then does one simple move (turn to camera, fold arms, nod or smile) and holds the end pose for a second. 3 to 4 seconds. No sound.
  - **Still:** take the photo from the first frame of the clip, or shoot it without the person moving between the two, so the change from photo to video is not a jump.
  - **Grid:** a video has no cut-out, so the grid fades out of the frame while the clip plays and returns when it stops. The white background of the clip takes the Paper colour.
  - **File:** same 4:5 crop as the photo, 800 by 1000 pixels, MP4 (H.264), 25 frames a second, no audio track, under 500 KB, named to match the photo (`firstname-surname.mp4`) in `public/media/team/`. The site loads a clip only when someone asks for it, so the page stays light.
- **No photo yet:** the card shows the person's initials on the grid. Never use a stock photo or an illustration in place of a person.
- **Consent:** a photo is published only with the person's agreement, and is removed when they leave.

Four treatments, defined on the "Plot - photo treatments" board:

1. **Framed:** full colour, 1px Ink border, offset shadow. The default.
2. **Annotated:** numbered call-outs naming the kit in shot. Three per image at most on photos; rack diagrams may have more.
3. **Duotone:** greyscale multiplied over Electric, with `grid.tint-duotone`. For text over photos and to bring off-palette photos on brand.
4. **Gridded:** the grid over a full-bleed photo with a figure tag. For section openers and covers.

Product cut-outs sit on Paper with the faint grid in listings, and on Electric with the full grid when featured.

## Logo

The elephant is split down the middle in the close pair: Electric on the left, Electric Deep on the right. The same two blues are used on every background; only the name changes colour. Colours are in `brand/tokens.json` under `logo.*`.

| Background | Elephant left / right | Name | How |
|---|---|---|---|
| White and Paper | Electric `#1F5BFF` / Electric Deep `#1746C7` | Ink | Straight on the background |
| Ink, Night, tinted photos, video | Electric `#1F5BFF` / Electric Deep `#1746C7` | White | Straight on the background |
| Electric | Electric `#1F5BFF` / Electric Deep `#1746C7` | Ink | On a white plate (`logo.on-brand.plate`) |
| One colour | All white, or all Ink | Same | Fallback for single-colour reproduction only |

Rules:

- Never place the elephant straight on the Electric background: one of its two blues is Electric and half of it disappears. Use the white plate.
- Over photos, use the dark tint (`grid.tint-video` or `grid.tint-duotone`) under the logo so both blues stay visible.
- Do not swap in other blues. The strong pair, the lighter on-dark pair and Logo Deep `#0B2A9A` are retired.
- The fix on Electric (white plate), the name lettering, slogan version, minimum sizes and clear space are still in review.

Logo files are in `public/brand/`. They are recoloured from a PNG; final artwork must be exported from the vector files.
