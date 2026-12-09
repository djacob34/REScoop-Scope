# REScoop.eu proposal microsite

A three-page proposal by Danielle Jacobson for the REScoop.eu website revamp:

| Route | Chapter |
|---|---|
| `/` | The proposal (what) |
| `/delivery/` | Project delivery (how and when; includes the URL-level scope explorer, Gantt and fee) |
| `/partner/` | Your project partner (who and why) |

A combined print version of all three chapters, with every accordion expanded, is generated at build time as `proposal-danielle-jacobson-rescoop.pdf`. It is a downloadable file, not a fourth route.

The site is static Astro + TypeScript with no client framework and no analytics. The only JavaScript is a small inline script that expands `<details>` when someone prints from the browser. Raleway (SIL Open Font License) is self-hosted through `@fontsource/raleway`.

## Structure

```
site/
  src/data/content.ts    sanitised proposal copy (team, cases, templates, tools…)
  src/data/timeline.ts   2027 plan: lanes, bars, milestones, batches
  src/data/budget.ts     client-facing fee allocation (fails the build unless it sums to €38,500)
  src/styles/            tokens (global.css), components (site.css), print.css
  src/components/        Gantt, motif, next-chapter link
  src/pages/             the three routes
  scripts/pdf.cjs        builds the combined PDF with Playwright + pdf-lib
  scripts/shots.cjs      screenshots at 1440/1024/768/390 for review
```

`private/` (decisions, compliance matrix, QA report, screenshots) is gitignored. No internal workbook or cost data is imported by the site.

## Run locally

Requires Node 22+. Playwright with Chromium is needed only to make the PDF.

```bash
cd site
```

```bash
npm install
```

```bash
npm run dev
```

## Build

```bash
npm run build
```

This runs `astro build` and then `node scripts/pdf.cjs`. The output goes to `site/dist/`. To build without the PDF, use `npm run build:site`.

## Deploy (only after Danielle's approval)

### Railway

`site/railway.json` sets everything except two settings in the Railway dashboard:

1. Service → Settings → Source: **Root Directory `/site`** and the branch you want to deploy.
2. Optional: Service → Variables → `SITE_PASSWORD` (and `SITE_USER`, default `rescoop`) to put the site behind a login. Without it the site is public.
3. Settings → Networking → Generate Domain.

Railway runs `npm run build:deploy` (Astro only, no browser) and starts `node server.mjs`, which serves `dist/` on `$PORT` (behind HTTP Basic Auth only if `SITE_PASSWORD` is set). Railway cannot render the PDF, so run `npm run build` locally and commit `site/public/proposal-danielle-jacobson-rescoop.pdf` whenever the copy changes.


Nothing has been deployed. When the offer is approved:

1. Host `site/dist/` on any static host. The host must require authentication, for example password protection on Netlify, Cloudflare Access, Vercel deployment protection, or basic auth on your own server. The `noindex` meta tag and `robots.txt` stop search engines indexing the site, but they are **not** access control.
2. Before you build, confirm the contact details in `src/data/content.ts` (`meta.contact`) and the offer label (`meta.version`).
3. Share the link with the reviewers alongside the covering email and the PDF.
