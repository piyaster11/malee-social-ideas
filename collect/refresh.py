#!/usr/bin/env python3
"""Weekly refresh: merge a new public collection into data/competitors.json.

Inputs (all under $MALEE_RAW, default /tmp/malee-comp-research):
  pw/profiles.json        from collect/public_profiles.py (TikTok/FB/IG profile pages,
                          FB page-plugin posts with images)
  tiktok/<handle>.txt     yt-dlp --flat-playlist listings (see collect/README.md)
  tiktok/<handle>.thumbs.tsv  id<TAB>thumbnail URL from the same listing
  x/users.json            X user lookup (public_metrics)
  x/posts-<handle>.json   X recent posts (public_metrics, media)
  insights.json           optional "So what for Malee" notes written from this run

Rules: never replace good previous items with an empty or blocked fetch. Keep the
previous posts for that account and record it in coverage. Real data only.
"""
from __future__ import annotations

import io
import json
import os
import re
import sys
import time
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from assemble import parse_tiktok_file, hashtags, themes_from, thai_count  # noqa: E402

ICT = timezone(timedelta(hours=7))
ROOT = Path(__file__).resolve().parent.parent
RAW = Path(os.environ.get("MALEE_RAW", "/tmp/malee-comp-research"))
MEDIA = ROOT / "media" / "competitors"
DATA = ROOT / "data" / "competitors.json"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"

TT_ACCOUNTS = {  # handle -> brand
    "malee_onlinestore": "Malee", "tipco.online": "Tipco", "doikham.official": "Doi Kham",
    "chabaajuice": "Chabaa", "asiaticshop": "Cocomax", "foremostthailand": "Foremost",
    "dutchmill.yoghurtdrink": "Dutch Mill", "dutchmill.milk.official": "Dutch Mill",
    "dutchmilldelivery": "Dutch Mill", "if_thailand_official": "if",
}
FB_NAMES = {
    "MaleeSociety": ["Malee", "มาลี"], "Tipco.HealthSociety": ["Tipco Health Society", "TIPCO"],
    "DoikhamFP": ["ดอยคำ - Doi Kham"], "Chabaaofficial": ["CHABAA"], "ufcrefreshcoco": ["UFC Coconut Water"],
    "ifofficialTH": ["อีฟ - if"], "CocomaxThailand": ["Cocomax Thailand"], "CocoMAXLive": ["cocomax, coconut water"],
    "CHAOKOH.TH": ["Chaokoh"], "dutchmillgroup.thailand": ["Dutch Mill Group"],
    "DutchieYoghurt": ["DUTCHIE YOGHURT | ดัชชี่ โยเกิร์ต", "DUTCHIE YOGHURT"], "ForemostThailand": ["Foremost Thailand"],
}
MONTHS = {m: i for i, m in enumerate(["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"], 1)}
TH_MONTHS = ["", "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."]
EN_MONTHS = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

log = {"blocked": [], "kept": [], "new": {}, "updated": {}, "notes": []}


def norm(s: str) -> str:
    return re.sub(r"\s+", "", (s or "").replace("…", "").replace("...", ""))[:60].casefold()


def fetch(url: str, timeout=30) -> bytes | None:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Referer": "https://www.tiktok.com/"})
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.read()
    except Exception as e:
        print("  fetch fail", url[:90], e)
        return None


def save_image(url: str, stem: str, width=400):
    from PIL import Image
    out = MEDIA / f"{stem}.webp"
    if out.exists():
        with Image.open(out) as im:
            return {"file": f"media/competitors/{out.name}", "width": im.width, "height": im.height}
    raw = fetch(url)
    if not raw:
        return None
    try:
        im = Image.open(io.BytesIO(raw)).convert("RGB")
    except Exception as e:
        print("  bad image", stem, e)
        return None
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)))
    im.save(out, "WEBP", quality=78)
    time.sleep(0.4)
    return {"file": f"media/competitors/{out.name}", "width": im.width, "height": im.height}


def rel_date(token: str, col: datetime):
    t = token.strip()
    m = re.fullmatch(r"(\d+)\s*([hdm])", t, re.I)
    if m:
        n, u = int(m.group(1)), m.group(2).lower()
        return (col - {"h": timedelta(hours=n), "d": timedelta(days=n), "m": timedelta(minutes=n)}[u]).date().isoformat(), "relative"
    m = re.fullmatch(r"([A-Za-z]{3})\s+(\d{1,2})(?:,\s*(\d{4}))?", t)
    if m:
        mon, day = MONTHS[m.group(1).lower()], int(m.group(2))
        year = int(m.group(3)) if m.group(3) else (col.year if mon <= col.month else col.year - 1)
        return f"{year:04d}-{mon:02d}-{day:02d}", "month_day"
    m = re.fullmatch(r"(\d{1,2})\s+([A-Za-z]{3})(?:\s+(\d{4}))?", t)
    if m:
        mon, day = MONTHS[m.group(2).lower()], int(m.group(1))
        year = int(m.group(3)) if m.group(3) else (col.year if mon <= col.month else col.year - 1)
        return f"{year:04d}-{mon:02d}-{day:02d}", "month_day"
    return None, "unknown"


def fb_post_from_dom(item: dict, brand: str, slug: str, col: datetime):
    lines = [ln.strip() for ln in (item.get("text") or "").splitlines() if ln.strip()]
    names = {n.casefold() for n in FB_NAMES.get(slug, [])}
    if lines and names and lines[0].casefold() not in names:
        return None  # a post by another page that this page shared; not this brand's own post
    t = item.get("time")
    # drop header (page name, time) and footer
    body = []
    seen_time = False
    for ln in lines:
        if not seen_time:
            if ln == t:
                seen_time = True
            continue
        if ln in ("ดูเพิ่มเติมบน Facebook", "แชร์", "Share", "ถูกใจ", "Like", "แสดงความคิดเห็น", "Comment"):
            continue
        body.append(ln)
    if not seen_time:
        body = [ln for ln in lines if ln.casefold() not in names]
    metrics = []
    while body and re.fullmatch(r"[\d.,]+\s*(K|พัน|หมื่น|แสน)?", body[-1]):
        metrics.append(body.pop())
    metrics.reverse()
    duration = None
    if body and re.fullmatch(r"\d+:\d{2}(:\d{2})?", body[-1]):
        duration = body.pop()
    body = [b for b in body if not re.fullmatch(r"\+\d+", b)]
    caption = re.sub(r"\s+", " ", " ".join(body)).strip()
    caption = re.sub(r"\s*…\s*(ดูเพิ่มเติม|See more)$", "…", caption)
    if not caption:
        return None
    date, prec = rel_date(t or "", col)

    def num(x):
        return thai_count(x)[1] if x is not None else None

    reacts = num(metrics[0]) if len(metrics) >= 1 else None
    comments = num(metrics[1]) if len(metrics) >= 2 else None
    shares = num(metrics[2]) if len(metrics) >= 3 else None
    imgs = [i for i in item.get("imgs") or [] if "/t39.30808-1/" not in i["src"]]  # skip avatars
    return {
        "brand": brand, "platform": "facebook", "date": date, "date_precision": prec, "relative": t,
        "caption": caption, "url": f"https://www.facebook.com/{slug}/", "permalink_known": False,
        "reactions": reacts, "comments": comments, "shares": shares, "likes": None, "views": None,
        "format": "video" if duration or any("t15.5256" in i["src"] for i in imgs) else ("carousel" if len(imgs) > 1 else ("image" if imgs else "post")),
        "duration": duration, "source": "facebook_page_plugin_public_timeline", "handle": slug,
        "_img": imgs[0]["src"] if imgs else None,
    }


TH_FULL = {m: i for i, m in enumerate(["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม",
                                         "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"], 1)}


def fb_www_header_post(rec: dict, brand: str, slug: str):
    """Latest post shown on the public www page header when the plugin is a login wall."""
    lines = [ln.strip() for ln in (rec.get("www_text") or "").splitlines()]
    for i, ln in enumerate(lines):
        m = re.match(r"วัน\S*ที่\s+(\d{1,2})\s+(\S+)\s+(\d{4})\s+เวลา\s+(\d{1,2}):(\d{2})", ln)
        if not m or m.group(2) not in TH_FULL:
            continue
        dt = datetime(int(m.group(3)), TH_FULL[m.group(2)], int(m.group(1)), int(m.group(4)), int(m.group(5)), tzinfo=ICT)
        j = i + 1
        while j < len(lines) and lines[j] != "·":
            j += 1
        body, j = [], j + 1
        trunc = False
        while j < len(lines):
            t = lines[j]
            if t.startswith("ความรู้สึกทั้งหมด") or re.match(r"\d+:\d{2} / \d+:\d{2}", t):
                break
            if t.endswith("ดูเพิ่มเติม"):
                body.append(t.replace("ดูเพิ่มเติม", "").rstrip(". ").strip())
                trunc = True
                break
            if t:
                body.append(t)
            j += 1
        nums = []
        while j < len(lines) and not lines[j].startswith("ความรู้สึกทั้งหมด") and j < i + 60:
            j += 1
        j += 1
        while j < len(lines) and re.fullmatch(r"[\d.,]+\s*(K|พัน|หมื่น|แสน)?", lines[j]):
            nums.append(thai_count(lines[j])[1])
            j += 1
        cap = re.sub(r"\s+", " ", " ".join(b for b in body if b)).strip()
        if not cap:
            return None
        vid = any(re.match(r"\d+:\d{2} / ", x) for x in lines[i:i + 40])
        return {
            "brand": brand, "platform": "facebook", "date": dt.date().isoformat(), "datetime_ict": dt.isoformat(),
            "date_precision": "exact_from_page", "caption": cap + ("…" if trunc else ""), "caption_truncated": trunc,
            "url": f"https://www.facebook.com/{slug}/", "permalink_known": False,
            "reactions": nums[0] if nums else None, "comments": nums[1] if len(nums) > 1 else None, "shares": None,
            "likes": None, "views": None, "format": "video" if vid else "post",
            "source": "facebook_www_public_header_without_login", "handle": slug, "_img": None, "_video": vid,
        }
    return None


def www_video_thumb(slug: str):
    f = RAW / "pw" / f"fbwww-{slug}.html"
    if not f.exists():
        return None
    from html import unescape
    m = re.search(r'<img[^>]+src="(https://scontent[^"]+/t15\.5256-10/[^"]+)"', f.read_text(errors="replace"))
    return unescape(m.group(1)) if m else None


def main():
    prev = json.loads(DATA.read_text(encoding="utf-8"))
    profiles = json.loads((RAW / "pw" / "profiles.json").read_text())
    col = datetime.fromisoformat(profiles["collected_at"]).astimezone(ICT)
    win_end = col.date()
    win_start = win_end - timedelta(days=30)
    seven_start = win_end - timedelta(days=6)
    posts = prev["posts"]
    brands = prev["brands"]
    acct = {(a["platform"], a.get("handle")): a for b in brands for a in b["accounts"]}
    before = {}
    for p in posts:
        if p.get("in_window"):
            k = (p["brand"], p["platform"])
            before[k] = before.get(k, 0) + 1

    # ---------- TikTok ----------
    tt_prof = {r["handle"]: r for r in profiles.get("tiktok", [])}
    for handle, brand in TT_ACCOUNTS.items():
        safe = handle.replace(".", "_")
        f = RAW / "tiktok" / f"{safe}.txt"
        fresh = parse_tiktok_file(f, brand, handle) if f.exists() else []
        a = acct.get(("tiktok", handle))
        # followers
        fol = (tt_prof.get(handle) or {}).get("followers")
        if fol is None:
            # yt-dlp channel_follower_count column, if present
            raw = f.read_text(errors="replace") if f.exists() else ""
            m = re.search(r"\\t(\d+)\\t" + re.escape(handle) + r"\s*$", raw.splitlines()[0]) if raw else None
            fol = int(m.group(1)) if m else None
        if a is not None:
            if fol is not None:
                a["followers_prev"] = (a.get("followers") or {}).get("approx")
                a["followers"] = {"approx": fol, "displayed": str(fol), "url": f"https://www.tiktok.com/@{handle}"}
            else:
                log["kept"].append(f"TikTok @{handle} followers (profile page gave no count)")
        if not fresh:
            log["blocked"].append(f"TikTok @{handle}: empty listing, kept previous videos")
            continue
        thumbs = {}
        tf = RAW / "tiktok" / f"{safe}.thumbs.tsv"
        if tf.exists():
            for ln in tf.read_text().splitlines():
                if "\t" in ln:
                    i, u = ln.split("\t", 1)
                    if u.startswith("http"):
                        thumbs[i] = u
        by_url = {p["url"]: p for p in posts if p["platform"] == "tiktok" and p.get("handle") == handle}
        n_new = n_upd = 0
        for q in fresh:
            q["account"] = handle
            vid = re.search(r"/video/(\d+)", q["url"] or "")
            vid = vid.group(1) if vid else None
            old = by_url.get(q["url"])
            if old:
                for k in ("views", "likes", "comments", "shares"):
                    if q.get(k) is not None:
                        old[k] = q[k]
                if q.get("caption") and len(q["caption"]) > len(old.get("caption") or ""):
                    old["caption"] = q["caption"]
                tgt = old
                n_upd += 1
            else:
                q["image"] = None
                posts.append(q)
                by_url[q["url"]] = q
                tgt = q
                n_new += 1
            if vid and not tgt.get("image") and tgt.get("date") and tgt["date"] >= win_start.isoformat() and thumbs.get(vid):
                tgt["image"] = save_image(thumbs[vid], f"tt-{vid}")
        log["new"][f"tiktok/{handle}"] = n_new
        log["updated"][f"tiktok/{handle}"] = n_upd

    # ---------- Facebook ----------
    prev_fb = [p for p in posts if p["platform"] == "facebook"]
    for rec in profiles.get("facebook", []):
        slug, brand = rec["slug"], rec["brand"]
        a = acct.get(("facebook", slug))
        blob = (rec.get("plugin_text") or "") + "\n" + (rec.get("www_text") or "")
        m = re.search(r"ผู้ติดตาม\s*([\d.,]+\s*(?:พัน|หมื่น|แสน|ล้าน)?)", blob)
        if a is not None:
            if m:
                disp, n = thai_count(m.group(1))
                a["followers_prev"] = (a.get("followers") or {}).get("approx")
                a["followers"] = {"displayed": m.group(0).strip(), "approx": n, "rounded": bool(re.search(r"พัน|หมื่น|แสน|ล้าน", m.group(0))),
                                  "url": rec["url"], "page_title": (rec.get("www_title") or a.get("followers", {}).get("page_title") or "").split("|")[0].strip()}
            else:
                log["kept"].append(f"Facebook {slug} followers")
        items = rec.get("plugin_posts") or []
        src = "facebook_page_plugin_public_timeline"
        fresh = []
        for it in items:
            q = fb_post_from_dom(it, brand, slug, col)
            if q:
                q["source"] = src
                fresh.append(q)
        if not fresh:
            q = fb_www_header_post(rec, brand, slug)
            if q:
                if q.pop("_video"):
                    q["_img"] = www_video_thumb(slug)
                fresh = [q]
                log["notes"].append(f"Facebook {slug}: plugin was a login wall; took the latest post on the public www header only")
        if not fresh:
            log["blocked"].append(f"Facebook {slug}: plugin/www showed no posts without login, kept previous items")
            continue
        n_new = n_upd = 0
        for q in fresh:
            key = norm(q["caption"])
            old = next((p for p in prev_fb if p.get("url", "").rstrip("/").endswith(slug) and (norm(p.get("caption")) == key or (key[:30] and norm(p.get("caption")).startswith(key[:30])))), None)
            img_url = q.pop("_img")
            if old:
                for k in ("reactions", "comments", "shares"):
                    if q.get(k) is not None:
                        old[k] = q[k]
                if len(q["caption"]) > len(old.get("caption") or ""):
                    old["caption"] = q["caption"]
                    old.pop("caption_truncated", None)
                tgt = old
                n_upd += 1
            else:
                q["logo"] = (a or {}).get("logo") or next((p.get("logo") for p in prev_fb if p.get("url", "").rstrip("/").endswith(slug) and p.get("logo")), None)
                q["image"] = None
                posts.append(q)
                prev_fb.append(q)
                tgt = q
                n_new += 1
            if img_url and not tgt.get("image") and tgt.get("date"):
                # stable name from the CDN file name, so a re-run reuses the same file
                import hashlib
                key = hashlib.md5(img_url.split("?")[0].encode()).hexdigest()[:8]
                stem = f"fb-{slug.replace('.', '-')}-{tgt['date']}-{key}"
                tgt["image"] = save_image(img_url, stem)
        log["new"][f"facebook/{slug}"] = n_new
        log["updated"][f"facebook/{slug}"] = n_upd

    # ---------- Instagram (followers only) ----------
    for rec in profiles.get("instagram", []):
        h = rec["handle"]
        a = acct.get(("instagram", h))
        if a is None:
            continue
        og = rec.get("og_description") or ""
        m = re.search(r"([\d.,]+[KkMm]?)\s*Followers", og) or re.search(r"ผู้ติดตาม\s*([\d.,]+[KkMm]?)", og)
        mp = re.search(r"([\d.,]+[KkMm]?)\s*Posts", og) or re.search(r"([\d.,]+[KkMm]?)\s*โพสต์", og)
        if m:
            disp = m.group(1)
            n = float(disp.rstrip("KkMm").replace(",", "")) * (1000 if disp[-1] in "Kk" else 1_000_000 if disp[-1] in "Mm" else 1)
            a["followers_prev"] = (a.get("followers") or {}).get("approx")
            a["followers"] = {"displayed": disp, "approx": int(n), "rounded": disp[-1] in "KkMm",
                              "posts": int(float(mp.group(1).rstrip("KkMm").replace(",", "")) * (1000 if mp.group(1)[-1] in "Kk" else 1)) if mp else (a.get("followers") or {}).get("posts")}
        else:
            log["kept"].append(f"Instagram @{h} followers (og:description not public this run)")

    # ---------- X ----------
    users = json.loads((RAW / "x" / "users.json").read_text()) if (RAW / "x" / "users.json").exists() else {"data": []}
    for u in users.get("data", []):
        a = acct.get(("x", u["username"]))
        if a is None:
            continue
        a["followers_prev"] = (a.get("followers") or {}).get("approx")
        a["followers"] = {"displayed": f"{u['followers_count']:,}", "approx": u["followers_count"], "rounded": False}
        pf = RAW / "x" / f"posts-{u['username']}.json"
        if pf.exists():
            d = json.loads(pf.read_text())
            tw = d.get("data") or []
            media = {m["media_key"]: m for m in (d.get("includes") or {}).get("media", [])}
            if tw:
                last = max(datetime.fromisoformat(t["created_at"].replace("Z", "+00:00")).astimezone(ICT) for t in tw)
                a["last_post"] = last.date().isoformat()
            inwin = 0
            for t in tw:
                dt = datetime.fromisoformat(t["created_at"].replace("Z", "+00:00")).astimezone(ICT)
                if dt.date() < win_start:
                    continue
                inwin += 1
                url = f"https://x.com/{u['username']}/status/{t['id']}"
                pm = t.get("public_metrics") or {}
                old = next((p for p in posts if p.get("url") == url), None)
                mk = ((t.get("attachments") or {}).get("media_keys") or [None])[0]
                mm = media.get(mk) or {}
                q = old or {"brand": a.get("_brand") or next(b["name"] for b in brands if a in b["accounts"]), "platform": "x",
                            "date": dt.date().isoformat(), "datetime_ict": dt.isoformat(), "date_precision": "exact",
                            "caption": t["text"], "url": url, "permalink_known": True, "reactions": None,
                            "format": {"video": "video", "animated_gif": "video", "photo": "image"}.get(mm.get("type"), "text"),
                            "source": "x_official_api_public_posts", "handle": u["username"], "image": None}
                q["likes"] = pm.get("like_count")
                q["comments"] = pm.get("reply_count")
                q["shares"] = (pm.get("retweet_count") or 0) + (pm.get("quote_count") or 0)
                q["views"] = pm.get("impression_count")
                if not old:
                    posts.append(q)
                img = mm.get("url") or mm.get("preview_image_url")
                if img and not q.get("image"):
                    q["image"] = save_image(img, f"x-{t['id']}")
            a["posts_in_window"] = inwin
    # ---------- recompute window, themes, counts ----------
    for p in posts:
        p["in_window"] = bool(p.get("date") and p["date"] >= win_start.isoformat())
        cap = p.get("caption") or ""
        p["hashtags"] = hashtags(cap)
        p["themes"] = themes_from(cap)
    posts.sort(key=lambda p: (p.get("date") or "", p["brand"]), reverse=True)
    counts = {}
    for b in brands:
        c = {"facebook": 0, "tiktok": 0, "instagram": 0, "x": 0}
        for p in posts:
            if p["brand"] == b["name"] and p["in_window"] and p["platform"] in c:
                c[p["platform"]] += 1
        counts[b["name"]] = c
    after = {}
    for p in posts:
        if p["in_window"]:
            k = (p["brand"], p["platform"])
            after[k] = after.get(k, 0) + 1

    def dlabel(d):
        return f"{d.day} {EN_MONTHS[d.month]}"

    window_label = f"{dlabel(win_start)}–{dlabel(win_end)} {win_end.year}"
    prev["schema_version"] = 1
    prev["collected_at"] = col.isoformat(timespec="seconds")
    prev["collected_at_label"] = col.strftime("%-d %b %Y, %H:%M") + " ICT (Bangkok time, UTC+7)"
    prev["window_start"] = win_start.isoformat()
    prev["window_end"] = win_end.isoformat()
    prev["window_label"] = window_label
    prev["seven_start"] = seven_start.isoformat()
    prev["posts"] = posts
    prev["counts"] = counts
    prev["refresh_log"] = {
        "run": col.isoformat(timespec="seconds"),
        "previous_collected_at": prev.get("refresh_log", {}).get("run") or "2026-11-30T14:07:30+07:00",
        "blocked_or_kept": log["blocked"] + log["kept"],
        "new_posts": log["new"], "updated_posts": log["updated"],
        "in_window_before": {f"{k[0]}/{k[1]}": v for k, v in sorted(before.items())},
        "in_window_after": {f"{k[0]}/{k[1]}": v for k, v in sorted(after.items())},
    }
    ins = RAW / "insights.json"
    if ins.exists():
        extra = json.loads(ins.read_text())
        if extra.get("insights"):
            prev["insights"] = extra["insights"]
        if extra.get("coverage"):
            prev["coverage"] = extra["coverage"]
    DATA.write_text(json.dumps(prev, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(prev["refresh_log"], ensure_ascii=False, indent=1))
    print("posts", len(posts), "in_window", sum(p["in_window"] for p in posts), "window", window_label)


if __name__ == "__main__":
    main()
