# Deployment

How this website reaches the internet, how to check or change the Vercel setup from the command line, and what still needs doing before launch. Keep this file up to date: any change made in the Vercel dashboard or through the CLI is recorded here.

## How it is wired

- **Platform** Vercel, team **Blue Elephant UK Ltd** (`blue-elephant-uk-ltd`), project **blue_elephant_uk_website**.
- **Git** connected to `Makintosh101/blue_elephant_uk_website` on GitHub. Every push to `main` builds and publishes production. Every other branch and pull request gets its own preview deployment behind a Vercel login (Standard deployment protection); production is public.
- **Root Directory** `blue-elephant-website` — the app lives in a subfolder, so Vercel must be pointed at it. If this is ever blank, builds "succeed" but serve nothing.
- **Framework Preset** Next.js. This must stay set by hand: the project was first linked when `main` held only a README, so Vercel guessed "Other" and served the `public/` folder as a static site — every page 404ed while the dashboard showed green. Fixed on 30 November 2026.
- **Production Branch** `main`.
- **Production address** https://blueelephantukwebsite.vercel.app until launch; the real domain is on the holding project until then (see Domains and DNS).
- The build Vercel runs is exactly `npm run build`, which runs the token build and the brand check first (`prebuild` in `package.json`). If `check:brand` fails, the deployment fails; fix the cause, never the check.
- A second project, **blue-elephant-holding** (Root Directory `blue-elephant-website/holding`, no framework), serves the static holding page from the same repository. Its builds are skipped unless `holding/` changed. Regenerate the page with `node holding/build.mjs` after brand changes.

## Domains and DNS

The domain **blueelephantuk.com** (registered at Bluehost until 2033) has its DNS managed in Vercel: team > Domains > blueelephantuk.com. Set up on 3 December 2026.

- `www.blueelephantuk.com` is the main address; the bare domain 308-redirects to it.
- Until launch, both are attached to the **blue-elephant-holding** project.
- The DNS zone carries the company's email and service records, copied from the old Wix DNS before the nameserver switch and audited on the way over: five Google Workspace MX records, the SPF record (Google, Zoho, ZeptoMail), DKIM keys (Google, Zoho ×2, ZeptoMail, Mailgun), DMARC, four verification TXT records (Google ×2, Miro, Zoho), the internal apps `app.` and `assets.` (Google-hosted), `devexpenses.` and `devexpenses-api.` (Cloudflare Pages), `bounce-zem.` (ZeptoMail) and the `mg.` Mailgun records. **Email runs on Google Workspace: treat every MX, SPF, DKIM and DMARC record as production infrastructure. Never delete or edit them without checking with whoever runs email.**
- Dropped in the move as dead or unused (3 Dec 2026): `imap.`/`pop.`/`smtp.` (target domain no longer exists), `hire.` (old shared-hosting box serving a 404), Mailchimp DKIM (`k2`/`k3`), Wix Ascend/SendGrid marketing records (`s1`/`s2`/`sel1._domainkey`, `sg.`), and `currentmail.` — the company no longer runs mail campaigns.
- Nameservers: `ns1.vercel-dns.com` and `ns2.vercel-dns.com`, set at Bluehost. Until that switch is made, the domain still points at Wix and none of the Vercel records are live.

## Security

- Both projects send security headers on every response: a Content-Security-Policy matched to what each site actually loads, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` and a locked-down `Permissions-Policy`. The website's live in `next.config.ts`; the holding page's in `holding/vercel.json`. Catalogue pictures come from the App's API Backend through `next/image`: its two hosts are the only outside addresses allowed in `images.remotePatterns`, and because the resized copies are served from the website's own address, `img-src` stays `'self'`.
- Dependabot (`.github/dependabot.yml` at the repository root) raises a weekly PR for dependency updates — routine bumps grouped into one PR, each with its own Vercel preview to check before merging.
- The DMARC record sends reports to `dmarc-reports@blueelephantuk.com`; that alias must exist in Google Workspace or the reports are lost. After months of clean reports, tighten the DMARC policy from `p=none` to `p=quarantine`.

## Analytics

Vercel Web Analytics runs on both projects (enabled in each project's Analytics tab; the website loads it through `@vercel/analytics` in the layout, the holding pages through the plain script tag). It is cookieless — no consent banner is needed — and filters known bots, so counts are real people. View under each project's Analytics tab. Google Analytics is deliberately not installed; adding it would require a working cookie consent banner first.

## Launch day: pointing the domain at the real site

The switch takes under a minute and needs no DNS changes:

1. In Vercel, open **blue-elephant-holding > Settings > Domains** and remove `www.blueelephantuk.com` and `blueelephantuk.com`.
2. Open **blue_elephant_uk_website > Settings > Domains** and add `www.blueelephantuk.com`, then `blueelephantuk.com` with "Redirect to www.blueelephantuk.com".
3. Set `SITE_URL=https://www.blueelephantuk.com` and `SITE_INDEXABLE=true` on Production, and redeploy.
4. Check `https://www.blueelephantuk.com` serves the site, the bare domain redirects, and `/sitemap.xml` uses the real address.

The holding project is kept (unlinked from the domain) in case it is ever needed again.

## Environment variables

Set under Project > Settings > Environment Variables. Names and meanings live in `.env.example`; never commit real values.

| Variable | Where | Notes |
|---|---|---|
| `SITE_URL` | Production only | The real public address, no trailing slash. Leave **unset** until the custom domain exists: the code falls back to the address Vercel gives the project. Never leave it on the example.com placeholder — the sitemap and canonical links would point at the wrong site |
| `SITE_INDEXABLE` | Production only | `false` until launch. Previews are never indexable regardless |
| `NEXT_PUBLIC_APP_LOGIN_URL` | All | The App's login page, for the "Client login" link. While it is unset the link is not shown anywhere, nor is the line on the contact page that points to it |
| `CATALOGUE_API_URL`, `CATALOGUE_API_KEY` | Production and Preview | Server only, read by the catalogue and team fetches. Never prefix with `NEXT_PUBLIC_`, never send to a browser. Mark the key **Sensitive**. See Catalogue below |
| `CRON_SECRET` | Production | A long random value of your own, marked **Sensitive**. Vercel sends it with the nightly refresh, and the site refuses the refresh without it. See Nightly refresh below |

## Nightly refresh

The equipment catalogue and the team are refreshed together, once a night.

- **How:** `vercel.json` has Vercel call `/api/refresh` at 03:00 UTC every day (`crons`). That marks everything saved from the App's API as out of date. The next visit to an equipment or team page fetches that endpoint once, and each page rebuilds from it the next time it is visited. So a night costs one request per endpoint, however many pages there are.
- **Set `CRON_SECRET` on Production**, or the refresh is refused (`401`) and nothing changes at night. Any long random value will do, for example from `openssl rand -hex 32`. Vercel sends it automatically as `Authorization: Bearer <value>`. Redeploy after adding it.
- **Production only.** Vercel runs scheduled jobs on the production deployment, not on previews. On some Vercel plans the job runs at any point within the hour.
- **Safety net:** anything saved from the API is also refetched once it is more than 24 hours old, so previews, and production on a night the job does not run, still refresh daily on their own.
- **Order matters with the App.** The App's own data refresh is still run by hand. Once it has a schedule, keep 03:00 UTC after it, or change the time in `vercel.json`; otherwise the website picks up the App's changes a night late.
- **To check it:** Vercel > the project > Settings > Cron Jobs lists the job and can run it on demand; each run appears in the project's logs as a request to `/api/refresh` answering `200`.
- **To refresh at once** without waiting for the night, redeploy (see Catalogue below), or run the job from that Cron Jobs page.

## Catalogue

The equipment pages are built from the App's API Backend (`docs/catalogue-api.md`; the backend's hand-off has the full detail). The App has two separate systems, each with its own key:

| | `CATALOGUE_API_URL` | Key |
|---|---|---|
| Dev | `https://be-app-api-service-dev-ot6qzqpgva-ew.a.run.app` | Dev key |
| Production (not released yet on 8 December 2026) | `https://be-app-api-service-qc652ookkq-ew.a.run.app` | Production key |

Which Vercel environment uses which:

| Vercel environment | Now | From the App's production release |
|---|---|---|
| Preview | Dev URL and dev key (set 8 December 2026) | Dev URL and dev key |
| Development | Dev URL and dev key (set 8 December 2026) | Dev URL and dev key |
| Production | Dev URL and dev key, while `main` is still the development site. **Not confirmed as ticked on 8 December 2026** | Production URL and production key |
| Local | Neither: the supplied files are used | Neither |

- A key starts with `bei_` and is shown once when Blue Elephant issues it. Put it straight into Vercel as a Sensitive variable. Never in the repository, a URL, a ticket or a message.
- **The same key reads the team** (`docs/team-api.md`), and Blue Elephant grants each endpoint to a key separately. A key that has the catalogue but not the team fails the build with `Team API answered 403 endpoint_not_allowed`. Check both with the `curl` lines in the two hand-offs before deploying.
- If either variable is missing, the build does not fail: it uses the supplied file (`src/content/catalogue-fixture.json`) and shows no pictures, and says so in the build log. The exception is a launched site (`SITE_INDEXABLE=true`), which refuses to build without both.
- A variable change does not rebuild anything: redeploy afterwards. Check the connection first with the `curl` line in the hand-off's Quick start; expect `200`.
- When Blue Elephant replaces a key the old one stops at once. Agree a time, update the variable, redeploy. Until then the site keeps serving its last good pages.
- **To show a change made in the App straight away, redeploy** (or push a commit). Every deployment fetches both endpoints afresh when it builds, then follows the nightly refresh above. This relies on `experimental.fetchCacheKeyPrefix` in `next.config.ts`, set to the deployment's id: without it Next.js reuses a response saved by an earlier deployment for up to 24 hours, and a redeploy would show yesterday's data.
- If the key's request limit is used up (`429`), the build waits for the time the API gives and asks again, three attempts at most; the dev key allowed five requests a minute on 8 December 2026 (`docs/catalogue-api.md`), and if the API asks for a wait longer than a minute, such as a spent daily allowance, the build fails instead of waiting. If a build fails with `Catalogue API answered <status> <code> (correlation <id>)`, the previous deployment stays live; send Blue Elephant the status, the code, the correlation id and the time, never the key.
- In a Codespace the two values can be kept as **Codespaces secrets** named `CATALOGUE_API_URL` and `CATALOGUE_API_KEY` instead of in `.env.local`; they take priority over the empty lines in that file. Terminals opened before a secret was added do not have it: open a new one.
- Pictures are resized by Vercel's image optimisation, which is billed by use. Watch the project's Usage tab in the first month with the full catalogue.

## Moving to the App's production API

On 8 December 2026 both endpoints (catalogue and team) are live on the App's dev system only, and the website work is in pull request #5, unmerged. Blue Elephant is promoting the dev API to production on the backend and will then merge.

Pull request #5 was merged on 21 December 2026, before the production API, so `main` reads the dev system for now. Steps 1 to 4 below still apply; step 5 becomes a production redeploy.

**The website needs no code change for the move.** Both API hosts are already allowed for catalogue pictures and for staff photos (`images.remotePatterns` in `next.config.ts`, `teamPhotoPaths` in `src/lib/team.ts`). The move is settings in Vercel.

Before anything calls production:

1. **Slugs.** The first call to the production catalogue fixes every item's slug for good. Agree any change to how names or slugs look with the App team first. The check in step 3 is such a call.

Then, in order:

2. **The App team confirms** that production serves all four of these, with the team data loaded:
   - `/api/integrations/v1/catalogue` and `/api/integrations/v1/team`
   - `/api/public/catalog/images/…` and `/api/public/team/photos/…`

   and issues a production key (it starts `bei_`) that is **granted both endpoints**. Ask what its request limits are. Each deployment and each night uses one request per endpoint; the hand-offs say 60 a minute, but the dev key began at one a minute and ten a day.
3. **Check the key** from a terminal, with the production values in the two variables. Do not paste the key anywhere else.

   ```bash
   for endpoint in catalogue team; do
     curl -sS -H "X-API-Key: $CATALOGUE_API_KEY" "$CATALOGUE_API_URL/api/integrations/v1/$endpoint" \
       -o "$endpoint.json" -w "$endpoint %{http_code} %{time_total}s\n"
   done
   ```

   Expect `200` twice: about 936 items in 13 categories, and about 31 people. `403 endpoint_not_allowed` means the key lacks that endpoint. Open one picture address from each file in a browser: both must load without a key. Delete the two files afterwards; the team file holds email addresses.
4. **In Vercel, for Production only**, set `CATALOGUE_API_URL` to `https://be-app-api-service-qc652ookkq-ew.a.run.app` and `CATALOGUE_API_KEY` to the production key, marked Sensitive, and add `CRON_SECRET` if it is not there (Nightly refresh above). Leave Preview and Development on the dev values.
5. **Merge pull request #5** with "Squash and merge" (it carries several empty rebuild commits), or redeploy production if it is already merged.
6. **Check the development site**, https://blueelephantukwebsite.vercel.app:
   - `/equipment` shows 13 categories, and a category page shows pictures.
   - `/about/team` shows the team.
   - The build log has no line saying `the supplied file is used`. A line saying `text withheld because it contains a price` names items whose description must be corrected in the App; one was known on 7 December 2026.
7. **Run the nightly job once** from Settings > Cron Jobs and expect `200`.

What changes with production data:

- **Addresses.** Production issues its own slugs. They differ from dev's and may differ from the supplied file's, which were a preview. Carry no addresses or redirects over from dev.
- **Size.** 936 items against dev's 119, so about 1,000 pages per build instead of about 175, and many more pictures passing through Vercel's image optimisation (watch the Usage tab).
- **The supplied file.** `src/content/catalogue-fixture.json` is the production catalogue as built on 7 December 2026. To keep local work in step, replace it whole with a fresh production response.

Not part of this step: the site stays closed to search engines (`SITE_INDEXABLE=false`) until the launch checklist below is done.

## The Vercel CLI

The dashboard and the CLI change the same settings; the CLI is scriptable and leaves a record in the terminal. No install needed:

```bash
npx vercel login       # prints a device link; approve it in the browser, logged in to the team
npx vercel logout      # always log out when working in a shared machine or Codespace
```

Everyday commands (add `--scope blue-elephant-uk-ltd` when not linked):

```bash
npx vercel project inspect blue_elephant_uk_website   # root directory, framework, production branch
npx vercel ls blue_elephant_uk_website                # recent deployments and their state
npx vercel inspect <deployment-url> --logs            # build log of one deployment
npx vercel redeploy <deployment-url>                  # rebuild a deployment after a settings change
```

Rules of the road:

- Settings changes (framework, root directory, branch, environment variables, protection) are made deliberately, one at a time, and recorded in this file with the date.
- A settings change does not rebuild anything. Redeploy the latest production deployment afterwards, or push a commit.
- Never paste tokens into the repository, the terminal history or this file. The device login flow needs no copied secrets.
- `npx vercel deploy` from a working copy bypasses Git and is not used; deployments come from pushes to GitHub only.

## Checking a deployment

After any deployment, confirm the result like a visitor would:

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://blueelephantukwebsite.vercel.app/
```

Expect `200`. A `404` with header `x-vercel-error: NOT_FOUND` means no deployment is assigned to the domain (wrong production branch, or the framework preset has slipped — see above). A `302` to `vercel.com/sso-api` is deployment protection doing its job on a preview.

## Before launch

1. Follow "Launch day" above to move the domain from the holding project to the website project.
2. Make sure every launched page is in `src/app/sitemap.ts` and no longer `noindex` (see `AGENTS.md`). Catalogue pages add themselves; the catalogue must be on the production API and key by then (Catalogue above), because production issues its own slugs and a launched site will not build without both variables.
3. Ship the **301 redirect map from the old Wix addresses** to the matching new pages (via `redirects` in `next.config.ts`), so the domain's accumulated search ranking transfers instead of dying on 404s. Capture the old URL list from Google Search Console (the site's existing verification records still work) while Google still lists them.
4. Add `src/app/llms.txt` (served at `/llms.txt`): a plain-text summary of the company and the site's main pages, for AI crawlers. Pointless before launch while the site is noindexed.
5. Add `BreadcrumbList` JSON-LD to the deep pages (services, markets, work, equipment items) once real content is in place; the `Organization` and `WebSite` blocks already ship in the layout.
6. Point an external uptime monitor (e.g. UptimeRobot, free) at `https://www.blueelephantuk.com/` so someone is emailed if the site goes down.
7. Run Lighthouse and an axe accessibility pass on the real content. The Privacy and Cookie pages must have real text before any form goes live (UK GDPR).
8. Optional, any time: transfer the domain registration from Bluehost to Vercel (team > Domains > Transfer In) so renewal is managed in Vercel too. Needs the domain unlocked at Bluehost and its auth (EPP) code. DNS does not change during the transfer because the nameservers already point at Vercel.

## Change log

- 30 Nov 2026 — project linked; Root Directory set to `blue-elephant-website`; environment variables added; `first-build` merged to `main`.
- 30 Nov 2026 — Framework Preset corrected from "Other" to Next.js via the API and production redeployed; first working production deployment.
- 30 Nov 2026 — `SITE_INDEXABLE` set explicitly to `false`; Node version pinned to 22.x; function region set to London (`lhr1`).
- 3 Dec 2026 — holding project created and deployed; `blueelephantuk.com` + `www` attached to it; Vercel DNS zone created with all email and verification records; awaiting the nameserver switch at Bluehost.
- 3 Dec 2026 — full Wix DNS audit from the Wix panel: 10 further live records copied (internal apps, expenses app, Zoho/ZeptoMail/Mailgun email infrastructure); dead and mail-campaign records dropped (see Domains and DNS).
- 8 Dec 2026 — `CATALOGUE_API_URL` and `CATALOGUE_API_KEY` (the App's dev system) added in Vercel by Blue Elephant. The first attempt did not reach Preview, so the preview built from the supplied file; they were re-added with Preview and Development ticked. Whether Production is ticked was not confirmed.
- 8 Dec 2026 — on the App side: the dev key's request limit raised (it began at one a minute and ten a day; five a minute afterwards), and the team endpoint granted to the dev key.
- 8 Dec 2026 — in the repository, on `feature/equipment-catalogue` (pull request #5, unmerged): `vercel.json` added with the nightly job at 03:00 UTC, which takes effect on production once merged; `images.remotePatterns`, `images.minimumCacheTTL` of one hour and `experimental.fetchCacheKeyPrefix` set in `next.config.ts`. `CRON_SECRET` was asked for but not confirmed as added.
- 8 Dec 2026 — two preview builds of commit `c3104b0` and its retry failed at 20:41 and 20:43 UTC (deployments `5RhJWdiWS1VnykAyxfBBqyGMvu64` and `3yF5kT69VDgqsipGQhHhuLV2qa9o`). The cause was not found: Vercel's log was not read, the dev API answered normally between the two, and the same files built on a test branch and then on the pull request's branch at 20:51. If it recurs, read the log first (`npx vercel inspect <id> --logs`).
- 21 Dec 2026 — the production deployment of that merge (commit `71bbb44`, deployment `CautqBkexpuMmreY7dwxga8BEVPp`) failed 14 seconds in, at 21:58 UTC; the preview of the same files had built at 21:57. An empty commit (`a2f921f`) rebuilt it successfully at 22:00 and the development site was checked afterwards. The cause was not found: Vercel's log was not read. The production build began 38 seconds after the preview build and both read the App's dev system, whose key allows five requests a minute, so the request limit is the likeliest cause, as it may have been on 8 December. If it recurs, read the log first, and leave a minute between a preview build and the merge.
