# Competitor social collectors

Run these from the box, not from GitHub Actions. Facebook and Instagram often block unauthenticated runner IPs, and an empty fetch must not overwrite `data/competitors.json`.

Sources (public pages only, no login, no paid APIs, no keys):

- TikTok: `yt-dlp --flat-playlist` on the official public profiles (latest 40 videos), plus `%(thumbnails.0.url)s` for thumbnails
- TikTok / Facebook / Instagram profile stats: Playwright against public pages (`collect/public_profiles.py`)
- Facebook posts: the public page plugin timeline (latest 5 posts per page, parsed in the browser by `collect/fb_posts.js`), plus the public www header when the plugin shows a login wall (Malee, Tipco)
- Instagram: public `og:description` follower and post totals only. Posts need a login.
- X: Grok Bot public X tools (user lookup, then recent posts with public_metrics and media), saved as `x/users.json` and `x/posts-<handle>.json`

## Weekly refresh (used from 7 Dec 2026)

```bash
export MALEE_RAW=/workspace/malee-social-refresh/raw-YYYYMMDD   # one folder per run
mkdir -p $MALEE_RAW/{tiktok,pw,x}
# 1) TikTok listings (literal \t separators are fine; assemble.parse_tiktok_file handles them)
for h in malee_onlinestore tipco.online doikham.official chabaajuice asiaticshop foremostthailand \
         dutchmill.yoghurtdrink dutchmill.milk.official dutchmilldelivery if_thailand_official; do
  s=${h//./_}
  yt-dlp --flat-playlist --ignore-errors --no-warnings --playlist-end 40 \
    --print "%(id)s\t%(timestamp)s\t%(upload_date)s\t%(view_count)s\t%(like_count)s\t%(comment_count)s\t%(repost_count)s\t%(duration)s\t%(title).200s\t%(webpage_url)s\t%(channel)s\t%(channel_follower_count)s\t%(uploader)s" \
    "https://www.tiktok.com/@$h" > $MALEE_RAW/tiktok/$s.txt
  yt-dlp --flat-playlist --ignore-errors --no-warnings --playlist-end 40 \
    --print "%(id)s	%(thumbnails.0.url)s" "https://www.tiktok.com/@$h" > $MALEE_RAW/tiktok/$s.thumbs.tsv
  sleep 4
done
# 2) Profiles, Facebook plugin posts, Instagram followers
python3 collect/public_profiles.py
# 3) X: save the public lookups as $MALEE_RAW/x/users.json and x/posts-<handle>.json
# 4) Merge into data/competitors.json (keeps previous items when a fetch is empty or blocked,
#    refreshes counts on posts that are still listed, downloads new thumbnails, moves the window)
python3 collect/refresh.py
# 5) Rewrite data/competitors.json "insights" and "coverage" from this run's data only
python3 collect/write_top_insights.py   # then add panels for ids printed as NEED ANALYSIS
python3 build/build.py
node build/test.js --static
```

`refresh.py` writes `window_start`, `window_end`, `window_label`, `seven_start` and a `refresh_log` (in-window counts before and after, new and updated posts, and anything blocked or kept). The page reads the window label and the 7-day start from the data.

`collect/assemble.py` is the original 30 Nov 2026 one-off builder (hard-coded raw paths and X posts). Keep it for its parsing helpers; do not re-run it over newer data.
