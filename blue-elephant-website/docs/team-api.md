# Team API

How the website shows Blue Elephant's team. The App's API Backend sends the people; the website adds nothing about who they are.

The contract is the backend's hand-off of 8 December 2026, `website-team-api-developer-handoff.md` at the repository root: the request, the response, the errors and the go-live steps. It is the second endpoint the website reads, after the equipment catalogue (`docs/catalogue-api.md`), on the same host with the same key.

## Status on 8 December 2026

- Built and tested against the six invented people supplied with the hand-off, and against the dev API once Blue Elephant had added the team endpoint to the dev key.
- **Dev on 8 December 2026:** 31 people, in the agreed shape and order. By the evening, 8 were in a department and 23 had none, and four had no job title. Photos went live on dev that day: nine people had one at 19:07 UTC and one person at 20:37 UTC (Photos, below).
- **Each endpoint is granted to a key separately.** A key that has the catalogue but not the team fails the build with `Team API answered 403 endpoint_not_allowed`, so the production key needs both before launch.
- Most people have no photo and no department yet. The page copes with both.

## How the website uses it

| Part | Where | Notes |
|---|---|---|
| Rules | `src/lib/team.ts` | What is kept from a response, how people are grouped, which photo is used. No fetching, so it is tested directly (`test/team.test.tsx`) |
| Reading the API | `src/lib/team-api.ts`, through `src/lib/integrations-api.ts` | Server only. The catalogue uses the same reader, so both endpoints share the key, the nightly refresh, the wait on `429` and the error wording. A failed call, a missing list or an empty `people` throws, so the last good page stays in place |
| Pages | `src/app/about/team/page.tsx`, `src/app/about/page.tsx` | Both show the team, pre-rendered and refreshed once a night with the catalogue (`docs/deployment.md` > Nightly refresh) |
| Website-side additions | `src/content/team.ts` | The one-line description, and a portrait with its video clip, for a person by name. The API carries neither a description nor video |

Decisions:

- **Email addresses are not shown** (Blue Elephant, 8 December 2026). The address is left behind at the moment the response is read, so it cannot reach a page.
- **Refreshed once a night, together with the catalogue** (Blue Elephant, 8 December 2026). The hand-off asks that nobody stays on the site once they are gone from the response; nightly keeps that gap to a day at most.
- **Order:** departments in the order the API sends, which Blue Elephant sets. People in the order the API sends: by first name, then last name. A department with nobody in it is left out. People with no department follow the departments as a last group with no heading.
- **Shown as sent:** names, job titles and department names are not corrected on the website. `Managment` is spelled that way at the source and needs correcting there. A person with no job title has no title line; a person with no photo shows their initials.
- **Without `CATALOGUE_API_URL` and `CATALOGUE_API_KEY`** the site uses the supplied sample (`src/content/team-fixture.json`), whose six people are invented. A launched site (`SITE_INDEXABLE=true`) refuses to build without both variables.

## Photos

Live on dev since 8 December 2026 (the addendum at the end of the hand-off). A person who has a photo carries its address on the API host, under `/api/public/team/photos/`, with its size and the person's name as `alt`.

- **Allowed in two places, which must match:** `teamPhotoPaths` in `src/lib/team.ts` and `images.remotePatterns` in `next.config.ts`, each for the dev and the production host. A photo from any other address is not shown, and the build log says how many were held back.
- **Fitted to the frame.** The portrait frame is 4:5 upright. A photo fills it and is cropped from the centre (`object-fit: cover`), through `next/image`, which never enlarges the file it fetches. A landscape photo loses its sides, so it is fetched wider than the frame for its height to fill it: a 16:9 photo is fetched at more than twice the frame's width, about 50 to 120 KB each. An upright 4:5 photo needs less than half that.
- **Kept for an hour.** The API serves photos with `max-age=3600`, so that someone who leaves is gone promptly. `images.minimumCacheTTL` in `next.config.ts` is set to an hour to match; the Next.js default of four hours would otherwise win. Catalogue pictures are served as permanent and are still kept for a year.
- **The page itself is refreshed once a night.** Between someone leaving the response and that refresh, their card stays on the page, and once the hour is up its photo no longer loads. Blue Elephant chose one nightly refresh for everything over a more frequent one for the team.

What dev sent on 8 December 2026:

- **19:07 UTC:** nine photos, all PNG. Eight were 400 by 225 (landscape) and one 168 by 300. In the frame a landscape photo of that size keeps the middle 180 pixels of its width and is shown at 1.3 to 1.9 times its size, so it is soft.
- **20:37 UTC:** one photo only, a 1920 by 1080 JPEG; the other eight people's `photo` was `null` again. It is sharp on every screen. It is still landscape on a background, not a cut-out, so the grid does not show behind the person.
- **A new field, `photos`,** appeared at 20:37 on every person: a list, empty for someone with no photo, otherwise entries of `{ number, url, width, height, alt }`, with `photo` equal to entry number 1. It is not in the hand-off. The website ignores it, as agreed for unknown fields, and shows `photo`.

The website holds no portraits or clips of its own (`src/content/team.ts` is empty). The three stand-in portraits and clips supplied on 7 December 2026 were removed on 8 December at Blue Elephant's request. If one is added there later, it is used when the API sends none; with a video clip, the website's own portrait is used even when the API sends one, because a clip is filmed to start from its own still.

## Open points for the App team

The hand-off says the response is open to review. These are the gaps between it and the page as designed (`brand/guidelines/01-foundations.md` > Staff portraits, `brand/guidelines/03-voice-and-copy.md` > People):

1. **No way to keep someone off the website.** Everyone recorded as a current employee with an active sign-in is published. The brand rule is that a person appears with their agreement. A per-person "show on website" switch in the App would settle it.
2. **Removal depends on a refresh run by hand.** A leaver stays in the response until Blue Elephant's next data refresh, so the website cannot promise removal within a day until that refresh runs on a schedule.
3. **No order within a department.** The brand rule is by seniority, then surname. That needs a position set in the App; until then the order is by first name.
4. **Photo shape.** Dev now sends a 1920 by 1080 landscape photo on a background, which is sharp. The design is a 4:5 upright cut-out with a transparent background, 800 by 1000, so the grid shows behind the person and the file is lighter.
5. **What `photos` is for.** The list appeared on 8 December 2026 without a note. If the website should show more than the first photo, that needs agreeing.
6. **Email is sent but not used.** If it stays unused it could be left out of the response.
