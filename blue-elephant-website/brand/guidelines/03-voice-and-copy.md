# 03 Voice and shared copy

All repeated wording lives in `brand/copy.json`. This page explains how Blue Elephant sounds and how to use that file.

## The idea

The main slogan is **Your full service technical production partner.** It says what Blue Elephant is, and it is the line used as the main headline, under the logo and in sign-offs.

The secondary slogan is **Big capability. Boutique mentality.**, written as two statements on two lines. It says how Blue Elephant works. Every piece of writing should prove one half or the other.

- *Big capability* is shown with facts: numbers from the inventory database, named equipment, sectors delivered.
- *Boutique mentality* is shown with behaviour, in the three promises:
  1. The little things matter.
  2. Honest and accurate suggestions.
  3. One team, one goal.

## How we write

| Do | Do not |
|---|---|
| Short statements with a full stop. "Big capability." | Long openers, exclamation marks |
| Specific facts. "256,000 individual assets scanned out" | Vague claims. "A huge range of kit" |
| Plain words a production manager uses. "Add to kit list" | Marketing words. "Unlock your event potential" |
| Say what happens next. "We confirm availability with your quote." | Leave the reader guessing |
| Name the equipment exactly. "Analog Way Aquilon RS2" | Generic names where the real one is known |
| British spelling. "catalogue", "tonnes", "colour" | American spelling |

"Honest and accurate suggestions" applies to our own copy: never round a figure up, never claim stock is reserved when it is not, never invent a client, project or testimonial.

## Shared copy

| Key in `copy.json` | What it holds |
|---|---|
| `brand` | Name, main slogan, secondary slogan, supporting line, disciplines, sectors |
| `capability.stats` | The three figures with value, unit, label, source and status. Only a figure whose status is `ok` is shown |
| `promises`, `promise-details` | The three boutique promises, in order, and the sentence that explains each |
| `actions` | Every button and link label |
| `navigation.primary` | Main menu items, in order |
| `labels` | Mono label patterns: sheet, figure, product reference, data labels |
| `legal` | Price, kit list and availability lines, copyright |
| `contact` | The events and trade hire email addresses, telephone number and address |
| `formats` | How to write money, rates, weights, big numbers, dates, placeholders |

## Button labels

Use these exactly. One meaning, one label, everywhere.

| Action | Label |
|---|---|
| Ask for pricing, with an agreed brief | Request a quote |
| Start an event enquiry | Talk to our team |
| Open the equipment catalogue | Browse trade equipment |
| Add a product to a list | Add to kit list |
| Confirmation on the same button | Added ✓ |
| Open the list | View kit list |
| Begin a list | Start a kit list |
| Watch the film | Play showreel |
| Go to case studies | See our work |

## Labels

Mono, uppercase, parts separated by a spaced slash.

- Sections: `SHEET 02 / CATALOGUE`. Number sheets in page order.
- Images: `FIG. 03 / [VENUE]`.
- Products: a discipline letter and three digits: `V-001`, `A-004`.
- Data: `WEIGHT`, `DAY`, `WEEK`.

## People

Each person on the team page has up to three pieces of text. The name and job title come from the App's team API, exactly as held there; correct them in the App, not on the website. The one line is added on the website, in `src/content/team.ts`, and is left off until it is written.

- **Name:** first name and surname, as the person signs their emails.
- **Job title:** the real title, as on their email signature. Shown in mono capitals. No invented or playful titles.
- **One line:** a single sentence on what this person does for the client. Start with a verb, name the thing they look after, 12 words at most. Write "Plans the video system for your show and runs it on the day." Do not write "Passionate about delivering world-class solutions."

The team is grouped by department, leadership first, then in the order a client meets them: project management, the technical departments, warehouse and logistics. That order is set in the App. Within a department, list by seniority, then by surname; until the App can hold that order, people are listed by first name. Email addresses are not shown.

## Numbers

- Money: `£1,234.56`. Always two decimals.
- Rates: `£249.60 /day`, `£748.80 /week`.
- Weight: `86.45 kg`, with a space.
- Large numbers in full with commas: `182,000`. Never `182k`.
- Every published figure names its period ("in 2025") and has a source recorded in `copy.json`.

## Placeholders

Content not yet supplied is written in square brackets and capitals: `[PROJECT NAME]`, `[CLIENT LOGO]`. A placeholder must never be replaced with invented content.

## Open items

- `capability.stats`: the three 2026 figures (707 jobs, 32,495 inventory items, 302,924 equipment scans in and out) are held. Confirm each is final for publication, and that inventory size can be shared, then set its `status` to `ok`. Until then the website shows the promises without figures.
