# Competitor social collectors

Run these from the box, not from GitHub Actions. Facebook and Instagram often block unauthenticated runner IPs, and an empty fetch must not overwrite `data/competitors.json`.

This collection used:

- TikTok: `yt-dlp --flat-playlist` on official public profiles (no login)
- TikTok / Facebook / Instagram profile stats: Playwright against public pages (no login)
- Facebook posts: the public page plugin timeline, plus the public www header when the plugin showed a login wall
- Instagram: public `og:description` follower totals only; posts were not available without login
- X: Grok Bot public user and post lookups

After a new collection, run:

```bash
python3 collect/assemble.py
python3 collect/write_top_insights.py
# Edit data/top_post_insights.json for any post ids printed as NEED ANALYSIS.
# Write why, why_short, learning and a Malee recommendation from the real
# caption and first frame. Do not invent. Leave existing text in place.
python3 build/build.py
node build/test.js --static
```

`write_top_insights.py` recomputes the Top posts list for each Date filter (Last 7 days, Last 30 days, All collected) and lists new ids. It does not overwrite qualitative analysis. Median multiples are computed live in the page from the selected Date filter.

`collect/assemble.py` currently expects raw files under `/tmp/malee-comp-research/` from this run’s layout. Adjust paths if you change the collector output.
