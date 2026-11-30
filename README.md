# Malee Social Ideas

Draft social-content board for a Bangkok planning week of **30 November–6 December 2026**, with a calendar through **3 January 2027**. Father's Day is **Saturday 5 December 2026**.

Thai is the line meant for a post. English is an optional translation. This site does not publish anything to Facebook, Instagram, or TikTok.

The page is a **public mockup** once GitHub Pages is on. A `github.io` address can be opened by anyone with the link. It is not private, and it is not password-protected. `noindex` only asks crawlers to skip it.

## What is verified

Checked **30 November 2026 ICT**:

- **Father's Day / National Day** is **Saturday 5 December 2026**. The Bank of Thailand notification lists **Monday 7 December** as the substitute holiday. That is a timing fact, not a Malee closure or a sale.
- **12.12** (Saturday 12 December 2026) is named as a Double Day on KTC's TikTok Shop page, inside a campaign window dated through 31 December 2026. That is not a Malee price, voucher, or Live slot. KTC's Shopee 12.12 page was still headed 12 December 2025 when opened, so it is not used.
- **16 December 2026** is a special holiday for the Royal Cremation. The Government Public Relations Department (11 Nov 2026) places the ceremonies on **15–19 December**. The Bank of Thailand holiday page also lists 16 December as a bank holiday. The calendar leaves those days free of product posts.
- **31 December 2026** is New Year's Eve on the Bank of Thailand list. Christmas Day, 25 December, is not on that list.
- The Meteorological Department outlook issued 9 October 2026 describes the cool season into about mid-February 2027. A TNN interview on 29 November 2026 describes another cool pulse around 6–7 December. The pour ideas are editorial.

Cards marked **editorial** are filming suggestions. They are not measured trends and they are not popularity claims. A short "what we are not chasing" note records one public X Thailand snapshot from 30 Nov 2026. Volumes from that snapshot are not shown.

November cards N1–N7 stay in the archive on their original dates. The Results section stays labelled **EXAMPLE** until someone uploads a file in their own browser. Uploads and saved ideas stay in that browser. They are not sent to this site, and they do not move with you from an older preview address. Export CSV first.

## Layout

- `src/data.js` — current ideas, themes, calendar, sources (checked 30 Nov 2026)
- `src/archive.js` — October cards and November cards N1–N7, original dates, not this plan
- `src/gen.js` — offline synonym list and caption templates (no AI service)
- `src/app.js`, `src/page.html`, `src/style.css`
- `index.html` — built page, project-relative assets
- `dashboard-offline.html` — one file, including SheetJS, for use with the network off
- `competitors.html` — compact live competitor feed (posts start at the top of the page)
- `competitors-offline.html` — the same feed in one file
- `business-trends.html` — F&B, coconut and value-chain radar for the 8 Nov 2026 snapshot. It is a separate page, linked from the top of Social Ideas. This refresh does not rebuild it and does not add search-popularity charts.
- `business-trends-offline.html` — the same radar in one file
- `business/trends.json` — the 15 watchpoints and 10 sources
- `vendor/xlsx.full.min.js` — SheetJS Community Edition 0.20.3 (Apache-2.0). See `vendor/NOTICE-SheetJS.txt`


## Competitor social tab

The compact live feed is **`competitors.html`**. The **What competitors are posting** section on the board links to that page and also keeps a copy of the sample of Malee and nine rivals (Tipco, Doi Kham, Chabaa, UFC Refresh, if, Cocomax, Chaokoh, Dutch Mill, Foremost) on Facebook, Instagram, TikTok and X.

- `data/competitors.json` — collected posts, follower counts, coverage notes and the “So what for Malee” analysis
- `src/comp-data.js` — the same file as `window.SI_COMP_SOCIAL` (rewritten by `build/build.py`)
- `src/comp.js` — filters and cards
- `collect/assemble.py` and `collect/public_profiles.py` — box-side collectors (no login, no keys)

The sample dated **30 November 2026 ICT** covers roughly the previous 30 days where a public listing was available. Instagram posts could not be collected without a login; follower counts are shown where the public profile description was visible. Refresh the JSON from the box (see `collect/README.md`), then run `python3 build/build.py`. There is no GitHub Actions crawl, so an empty runner cannot overwrite this file.

## Build and test

```bash
python3 build/gen_template.py   # empty CSV/XLSX templates
python3 build/build.py          # index.html and dashboard-offline.html
node build/test.js --static     # syntax, paths, content rules
node build/test.js              # static checks plus headless Chrome
```

`node build/test.js` needs Chrome or Chromium (`CHROME_PATH` overrides the lookup).

## GitHub Pages

The site is built for a **project site** at `/malee-social-ideas/`. Styles, scripts, and templates use relative paths, so they resolve under that folder. `.nojekyll` is in the root so GitHub does not run Jekyll.

After this branch is on `main`, a repository admin turns Pages on:

1. Settings → Pages → Source: **GitHub Actions**. The workflow `.github/workflows/pages.yml` rebuilds and deploys on push to `main`.
2. If Actions is not available, choose **Deploy from a branch**, branch `main`, folder **`/ (root)`**. `.nojekyll` covers that path too.

The public URL will look like `https://<user>.github.io/malee-social-ideas/`. Open `dashboard-offline.html` beside it for the single-file copy. Do not treat either URL as confidential.
