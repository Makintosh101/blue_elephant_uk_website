# Deployment

How this website reaches the internet, how to check or change the Vercel setup from the command line, and what still needs doing before launch. Keep this file up to date: any change made in the Vercel dashboard or through the CLI is recorded here.

## How it is wired

- **Platform** Vercel, team **Blue Elephant UK Ltd** (`blue-elephant-uk-ltd`), project **blue_elephant_uk_website**.
- **Git** connected to `Makintosh101/blue_elephant_uk_website` on GitHub. Every push to `main` builds and publishes production. Every other branch and pull request gets its own preview deployment behind a Vercel login (Standard deployment protection); production is public.
- **Root Directory** `blue-elephant-website` — the app lives in a subfolder, so Vercel must be pointed at it. If this is ever blank, builds "succeed" but serve nothing.
- **Framework Preset** Next.js. This must stay set by hand: the project was first linked when `main` held only a README, so Vercel guessed "Other" and served the `public/` folder as a static site — every page 404ed while the dashboard showed green. Fixed on 30 November 2026.
- **Production Branch** `main`.
- **Production address** https://blueelephantukwebsite.vercel.app until a custom domain is added.
- The build Vercel runs is exactly `npm run build`, which runs the token build and the brand check first (`prebuild` in `package.json`). If `check:brand` fails, the deployment fails; fix the cause, never the check.

## Environment variables

Set under Project > Settings > Environment Variables. Names and meanings live in `.env.example`; never commit real values.

| Variable | Where | Notes |
|---|---|---|
| `SITE_URL` | Production only | The real public address, no trailing slash. Leave **unset** until the custom domain exists: the code falls back to the address Vercel gives the project. Never leave it on the example.com placeholder — the sitemap and canonical links would point at the wrong site |
| `SITE_INDEXABLE` | Production only | `false` until launch. Previews are never indexable regardless |
| `NEXT_PUBLIC_APP_LOGIN_URL` | All | The App's login page, for the "Client login" button |
| `CATALOGUE_API_URL`, `CATALOGUE_API_KEY` | Production and Preview, phase 4 | Server only, read by the catalogue fetch. Never prefix with `NEXT_PUBLIC_`, never send to a browser |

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

1. Add the custom domain under Project > Settings > Domains.
2. Set `SITE_URL` on Production to that address.
3. Set `SITE_INDEXABLE=true` on Production only.
4. Make sure every launched page is in `src/app/sitemap.ts` and no longer `noindex` (see `AGENTS.md`).
5. Align the project Node version (Settings > General) with `.nvmrc` (currently 22) so Vercel and local builds match.

## Change log

- 30 Nov 2026 — project linked; Root Directory set to `blue-elephant-website`; environment variables added; `first-build` merged to `main`.
- 30 Nov 2026 — Framework Preset corrected from "Other" to Next.js via the API and production redeployed; first working production deployment.
