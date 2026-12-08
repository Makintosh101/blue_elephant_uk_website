# Team API

How the website shows Blue Elephant's team. The App's API Backend sends the people; the website adds nothing about who they are.

The contract is the backend's hand-off of 8 December 2026, `website-team-api-developer-handoff.md` at the repository root: the request, the response, the errors and the go-live steps. It is the second endpoint the website reads, after the equipment catalogue (`docs/catalogue-api.md`), on the same host with the same key.

## Status on 8 December 2026

- Built and tested against the six invented people supplied with the hand-off, and against the dev API once Blue Elephant had added the team endpoint to the dev key.
- **Dev on 8 December 2026:** 31 people, in the agreed shape and order. Five are in a department (Managment 2, Events 1, Production 1, Warehouse 1) and 26 have none yet. Four have no job title. Nobody has a photo.
- **Each endpoint is granted to a key separately.** A key that has the catalogue but not the team fails the build with `Team API answered 403 endpoint_not_allowed`, so the production key needs both before launch.
- Photos are not sent yet, and most people have no department yet. The page copes with both.

## How the website uses it

| Part | Where | Notes |
|---|---|---|
| Rules | `src/lib/team.ts` | What is kept from a response, how people are grouped, which photo is used. No fetching, so it is tested directly (`test/team.test.tsx`) |
| Reading the API | `src/lib/team-api.ts`, through `src/lib/integrations-api.ts` | Server only. One call, cached 24 hours. The catalogue uses the same reader, so both endpoints share the key, the wait on `429` and the error wording. A failed call, a missing list or an empty `people` throws, so the last good page stays in place |
| Pages | `src/app/about/team/page.tsx`, `src/app/about/page.tsx` | Both show the team, pre-rendered and refreshed once a day |
| Website-side additions | `src/content/team.ts` | The one-line description, and a portrait with its video clip, for a person by name. The API carries neither a description nor video |

Decisions:

- **Email addresses are not shown** (Blue Elephant, 8 December 2026). The address is left behind at the moment the response is read, so it cannot reach a page.
- **Refreshed once a day, not once a week.** The hand-off asks that nobody stays on the site once they are gone from the response; daily keeps that gap to a day at most and costs one request a day.
- **Order:** departments in the order the API sends, which Blue Elephant sets. People in the order the API sends: by first name, then last name. A department with nobody in it is left out. People with no department follow the departments as a last group with no heading.
- **Shown as sent:** names, job titles and department names are not corrected on the website. `Managment` is spelled that way at the source and needs correcting there. A person with no job title has no title line; a person with no photo shows their initials.
- **Without `CATALOGUE_API_URL` and `CATALOGUE_API_KEY`** the site uses the supplied sample (`src/content/team-fixture.json`), whose six people are invented. A launched site (`SITE_INDEXABLE=true`) refuses to build without both variables.

## Photos

The API will send a photo as an address on the API host, with its size. Until Blue Elephant supplies the path, no photo from the API is shown: `next/image` only fetches from addresses it has been told to allow, and anything else would appear as a broken picture. When the path is known:

1. Add it to `teamPhotoPaths` in `src/lib/team.ts`, as `https://<API host>/<path>/`, for the dev and the production host.
2. Add the same path to `images.remotePatterns` in `next.config.ts`.

If photos arrive first, the build log says how many are being held back.

A portrait kept in the website (`public/media/team/`, listed in `src/content/team.ts`) is used when the API sends none. Where the website also holds a video clip for that person, its own portrait is used even when the API sends one, because the clip is filmed to start from that still.

## Open points for the App team

The hand-off says the response is open to review. These are the gaps between it and the page as designed (`brand/guidelines/01-foundations.md` > Staff portraits, `brand/guidelines/03-voice-and-copy.md` > People):

1. **No way to keep someone off the website.** Everyone recorded as a current employee with an active sign-in is published. The brand rule is that a person appears with their agreement. A per-person "show on website" switch in the App would settle it.
2. **Removal depends on a refresh run by hand.** A leaver stays in the response until Blue Elephant's next data refresh, so the website cannot promise removal within a day until that refresh runs on a schedule.
3. **No order within a department.** The brand rule is by seniority, then surname. That needs a position set in the App; until then the order is by first name.
4. **Photo shape.** The example is 800 by 800. The design is a 4:5 upright cut-out with a transparent background (800 by 1000), so the grid shows behind the person. A square photo with a background is cropped at the sides and covers the grid.
5. **The photo path**, as above.
6. **Email is sent but not used.** If it stays unused it could be left out of the response.
