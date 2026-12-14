# Malee Social Ideas

Draft social-content board for a Bangkok planning week of **14–20 December 2026**, with a calendar through **17 January 2027**. Product posts this week sit on **Monday 14** and **Sunday 20** only.

Thai is the line meant for a post. English is an optional translation. This site does not publish anything to Facebook, Instagram, or TikTok.

The page is a **public mockup** once GitHub Pages is on. A `github.io` address can be opened by anyone with the link. It is not private, and it is not password-protected. `noindex` only asks crawlers to skip it.

## What is verified

Checked **14 December 2026 ICT**:

- **Monday 14 December** is the last day of a POINTX Shopee and Lazada points window dated 10–14 Dec 2026 (page published 3 Dec 2026, read 14 Dec 2026). Saturday 12 December has passed. The points rate is not copied. It is not a Malee price.
- **15–19 December 2026** is the Royal Cremation period. The Bank of Thailand holiday page, opened 14 Dec 2026, still names **Wednesday 16 December** as a special bank holiday. Notification No. 61/2569, read 14 Dec 2026, ties that Wednesday to the ceremony. Thansettakij, 8 Dec 2026, places the ceremonies on 15–19 December. The calendar leaves those days free of product posts. This board does not draft ceremony footage or a condolence film.
- **Friday 25 December** is Christmas and is not on the 2026 Bank of Thailand list. Section 70 of the Labour Protection Act does not set the 25th as a pay date (JOBTOPGUN, updated 3 Dec 2026, read 14 Dec 2026). POINTX has its own points window on 25–27 Dec 2026. The rate is not copied. This board has no payday sale.
- **Thursday 31 December 2026** is New Year's Eve on the 2026 Bank of Thailand list. Notification No. 37/2569, read 7 Dec 2026 and not re-downloaded on 14 Dec, lists **Friday 1 January 2027** as New Year's Day for financial institutions.
- **Saturday 9 January 2027** is National Children's Day, the second Saturday of January. Thai PBS, 13 Dec 2026, and the Ministry of Education page, read 14 Dec 2026, both give that Saturday. **Sunday 10 January 2027 is not the day.** A slogan was published on 13 Dec 2026 and is not printed on these posts. No child is required on camera. It is not on the 2027 bank list.
- **Saturday 6 February 2027** is Chinese New Year. The Hong Kong Observatory 2027 conversion table, read 14 Dec 2026, lists that Saturday as the first day of the first lunar month (Ding-wei, year of the Goat). It is outside this board and is not a nationwide bank holiday.
- A Phayao area school calendar for academic year 2569, opened 7 Dec 2026 and not re-downloaded on 14 Dec, shows December still in term. The long break on that calendar starts 1 April 2570. This is not a national "school's out" week.
- The Meteorological Department 7-day forecast issued 13 Dec 2026 at 12:00, and the daily page issued 14 Dec 2026, describe cool-to-cold mornings in the north and northeast, with some rain possible, including in Bangkok and vicinity. Degree figures are not copied. The pour idea is editorial. Do not say Bangkok is cold.

Cards marked **editorial** are filming suggestions. They are not measured trends and they are not popularity claims. A short "what we are not chasing" note uses a TikTok roundup updated 9 Dec 2026 (still the week of 1–7 Dec) and two December format notes. Volumes and view counts from those pages are not shown. X Thailand trends were not retrieved on 14 Dec 2026: the trends endpoint returned client-forbidden, so no X names are listed from this check.

November cards N1–N7, the 30 Nov–5 Dec cards D1–D3, and the 8–13 Dec cards P1–P4 stay in the archive on their original dates. The Results section stays labelled **EXAMPLE** until someone uploads a file in their own browser. Uploads and saved ideas stay in that browser. They are not sent to this site, and they do not move with you from an older preview address. Export CSV first.

## Layout

- `src/data.js` — current ideas, themes, calendar, sources (checked 14 Dec 2026)
- `src/archive.js` — October cards, November cards N1–N7, D1–D3 from 30 Nov–5 Dec, and P1–P4 from 8–13 Dec, original dates, not this plan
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
