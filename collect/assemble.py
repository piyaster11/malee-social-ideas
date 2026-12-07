#!/usr/bin/env python3
"""Assemble data/competitors.json from public collections on this machine."""
from __future__ import annotations

import json
import re
from datetime import datetime, timedelta, timezone
from pathlib import Path

ICT = timezone(timedelta(hours=7))
WINDOW_START = datetime(2026, 10, 31, tzinfo=ICT)
COLLECTED = datetime(2026, 11, 30, 14, 15, tzinfo=ICT)
ROOT = Path(__file__).resolve().parent.parent
RAW = Path("/tmp/malee-comp-research")

MONTHS = {
    "jan": 1, "feb": 2, "mar": 3, "apr": 4, "may": 5, "jun": 6,
    "jul": 7, "aug": 8, "sep": 9, "oct": 10, "nov": 11, "dec": 12,
}


def thai_count(text: str):
    if not text:
        return None, None
    m = re.search(r"([\d]+(?:[.,]\d+)?)\s*(พัน|หมื่น|แสน|ล้าน|K|M|k|m)?", text)
    if not m:
        return text.strip(), None
    n = float(m.group(1).replace(",", ""))
    suf = m.group(2) or ""
    mul = {"พัน": 1_000, "หมื่น": 10_000, "แสน": 100_000, "ล้าน": 1_000_000,
           "K": 1_000, "k": 1_000, "M": 1_000_000, "m": 1_000_000}
    n *= mul.get(suf, 1)
    return m.group(0).strip(), int(round(n))


def parse_rel(token: str, col: datetime):
    token = token.strip()
    m = re.fullmatch(r"(\d+)\s*([hdm])", token, re.I)
    if m:
        n, u = int(m.group(1)), m.group(2).lower()
        delta = {"h": timedelta(hours=n), "d": timedelta(days=n), "m": timedelta(minutes=n)}[u]
        dt = col - delta
        return dt.date().isoformat(), token, "relative"
    m = re.fullmatch(r"([A-Za-z]{3})\s+(\d{1,2})", token)
    if m:
        mon = MONTHS[m.group(1).lower()[:3]]
        day = int(m.group(2))
        year = col.year if mon <= col.month else col.year - 1
        return f"{year:04d}-{mon:02d}-{day:02d}", token, "month_day"
    return None, token, "unknown"


def parse_plugin(text: str, brand: str, slug: str, page_names: list[str], collected: datetime):
    if not text or text.strip().startswith("สำรวจสิ่งที่คุณชื่นชอบ"):
        return []
    lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
    time_re = re.compile(r"^(\d+)\s*([hdm])$|^([A-Za-z]{3})\s+(\d{1,2})$", re.I)
    name_set = {n.casefold() for n in page_names}
    posts = []
    i = 0
    while i < len(lines):
        if time_re.match(lines[i]) and i > 0:
            rel = lines[i]
            i += 1
            body = []
            while i < len(lines):
                if lines[i] == "ดูเพิ่มเติมบน Facebook":
                    break
                if time_re.match(lines[i]) and i > 0 and (
                    lines[i - 1].casefold() in name_set or any(lines[i - 1].startswith(n) for n in page_names)
                ):
                    break
                # if next is time and current looks like a page name, break before consuming name
                if i + 1 < len(lines) and time_re.match(lines[i + 1]) and (
                    lines[i].casefold() in name_set or any(lines[i].startswith(n) for n in page_names)
                ):
                    break
                body.append(lines[i])
                i += 1
            fmt = "post"
            duration = None
            if body and re.fullmatch(r"\d+:\d{2}", body[-1]):
                duration = body.pop()
                fmt = "video"
            metrics = []
            while body and re.fullmatch(r"\d+", body[-1]):
                metrics.append(int(body.pop()))
            metrics.reverse()
            if body and re.fullmatch(r"\d+:\d{2}", body[-1]):
                duration = body.pop()
                fmt = "video"
            if duration and fmt == "post":
                fmt = "video"
            caption = " ".join(body).strip()
            caption = re.sub(r"\s+", " ", caption)
            date, rel_l, kind = parse_rel(rel, collected)
            in_window = bool(date and date >= WINDOW_START.date().isoformat())
            reacts = comments = shares = None
            if len(metrics) >= 1:
                reacts = metrics[0]
            if len(metrics) >= 2:
                comments = metrics[1]
            if len(metrics) >= 3:
                shares = metrics[2]
            if not caption:
                continue
            posts.append({
                "brand": brand,
                "platform": "facebook",
                "date": date,
                "date_precision": kind,
                "relative": rel_l,
                "caption": caption,
                "url": f"https://www.facebook.com/{slug}/",
                "permalink_known": False,
                "reactions": reacts,
                "comments": comments,
                "shares": shares,
                "likes": None,
                "views": None,
                "format": fmt,
                "duration": duration,
                "in_window": in_window,
                "source": "facebook_page_plugin_public_timeline",
            })
            continue
        i += 1
    return posts


def parse_tiktok_file(path: Path, brand: str, handle: str):
    raw = path.read_text(errors="replace")
    chunks = re.split(r"\n(?=\d{15,})", raw.strip()) if raw.strip() else []
    posts = []
    for ch in chunks:
        # captions can contain real newlines; join the whole record onto one line
        first = ch.replace("\r", " ").replace("\n", " ")
        parts = first.split("\\t") if ("\\t" in first and "\t" not in first) else first.split("\t")
        if len(parts) < 6:
            continue

        def num(x):
            if x in (None, "", "NA", "None"):
                return None
            try:
                return int(float(x))
            except Exception:
                return None

        ud = parts[2] if len(parts) > 2 else None
        ts = num(parts[1]) if len(parts) > 1 else None
        title = parts[8] if len(parts) > 8 else ""
        url = parts[9] if len(parts) > 9 else ""
        if not (url.startswith("http")):
            for p in parts:
                if p.startswith("http"):
                    url = p
                    break
        if len(parts) > 8 and not title.startswith("http"):
            title = parts[8]
        dt = None
        if ud and re.fullmatch(r"\d{8}", ud):
            dt = datetime.strptime(ud, "%Y%m%d").replace(tzinfo=ICT)
        elif ts:
            dt = datetime.fromtimestamp(ts, tz=timezone.utc).astimezone(ICT)
        date = dt.date().isoformat() if dt else None
        posts.append({
            "brand": brand,
            "platform": "tiktok",
            "date": date,
            "date_precision": "upload_date",
            "caption": (title or "").replace("\\n", " ").strip(),
            "url": url or f"https://www.tiktok.com/@{handle}",
            "permalink_known": bool(url and "/video/" in url),
            "views": num(parts[3]) if len(parts) > 3 else None,
            "likes": num(parts[4]) if len(parts) > 4 else None,
            "comments": num(parts[5]) if len(parts) > 5 else None,
            "shares": num(parts[6]) if len(parts) > 6 else None,
            "reactions": None,
            "format": "video",
            "duration_sec": num(parts[7]) if len(parts) > 7 else None,
            "handle": handle,
            "in_window": bool(dt and dt >= WINDOW_START),
            "source": "yt-dlp_public_tiktok_profile",
        })
    return posts


def hashtags(text: str):
    return re.findall(r"#[\wก-๙]+", text or "")


def themes_from(text: str):
    t = text or ""
    tags = []
    rules = [
        ("promo/price", r"ลด|โปร|พิเศษ|บาท|2\s*ขวด|2\s*แถม|7 วัน|11\.11|12\.12|ราคาสุดคุ้ม"),
        ("giveaway/gwp", r"รับฟรี|แจก|ของแถม|giftset|แก้ว"),
        ("presenter/IP", r"เซียวจ้าน|XiaoZhan|LingLing|Esther Bunny|บิวกิ้น|Billkin|หัวผลไม้"),
        ("new product", r"ใหม่|รสชาติใหม่|สูตรใหม่|เปิดตัว|Brake Plus|มะปี๊ด|Just Squeezed|จัสท์"),
        ("store/event", r"บูธ|สาขา|สวนลุมพินี|สวนรถไฟ|Big ?[Cc]|โลตัส|Lotus|7-Eleven|7-11|ย่าน|สีลม|อโศก"),
        ("recipe/usage", r"เมนู|สูตร|พอกหน้า|ทำอาหาร|กาแฟ|แกง|เก็บเห็ด"),
        ("health claim", r"ไลโคปีน|วิตามิน|โพแทสเซียม|แคลอรี|ไขมัน|DHA|โอเมก้า|โพรไบโอติก"),
        ("festival", r"ลอยกระทง|คริสต์มาส|Christmas|ฮาโลวีน|Halloween|ปีใหม่"),
        ("award/CSR", r"SUPERBRANDS|รางวัล|โรงพยาบาล|วิ่ง|น้ำท่วม"),
    ]
    for name, pat in rules:
        if re.search(pat, t, re.I):
            tags.append(name)
    return tags


def main():
    profiles = json.loads((RAW / "pw" / "profiles.json").read_text())
    collected = datetime.fromisoformat(profiles["collected_at"])

    # IG og followers
    ig_og = {
        "malee_thailand": {"displayed": "8,653", "approx": 8653, "following": 5, "posts": 126, "title": "Malee", "official_evidence": "Matching brand; previously linked in public snapshots. Not in the malee.co.th/home footer in this collection (footer lists Facebook and TikTok)."},
        "tipco.official": {"displayed": "1,824", "approx": 1824, "following": 11, "posts": 462, "title": "Tipco Official", "official_evidence": "Campaign account used in earlier public snapshot; not the Instagram link on tipco.net (that page links @tipco.online)."},
        "tipco.online": {"displayed": "7,151", "approx": 7151, "following": 3, "posts": 484, "title": "Tipco Online", "official_evidence": "Linked from tipco.net."},
        "doikham.official": {"displayed": "18K", "approx": 18000, "following": 0, "posts": 1296, "title": "Doikham ดอยคำ", "official_evidence": "Linked from doikham.co.th.", "rounded": True},
        "chabaajuice": {"displayed": "5,366", "approx": 5366, "following": 3, "posts": 550, "title": "Chabaaofficial", "official_evidence": "Listed on Chabaa's public Sale Here brand page and matches the official Facebook name."},
        "cocomax_live": {"displayed": "5,627", "approx": 5627, "following": 3847, "posts": 1376, "title": "cocomax, coconut water", "official_evidence": "Linked from cocomax.com."},
        "dutchmill.yoghurtdrink": {"displayed": "10K", "approx": 10000, "following": 0, "posts": 182, "title": "Dutch Mill Drinking Yoghurt นมเปรี้ยวดัชมิลล์", "official_evidence": "Brand-named drinking-yoghurt account; not listed on dutchmill.co.th in this collection (site lists group Facebook and @dutchmilldelivery).", "rounded": True},
        "foremostthailand": {"displayed": "3,780", "approx": 3780, "following": 1, "posts": 252, "title": "Foremost Thailand", "official_evidence": "Public profile matching the brand name. Not linked from foremostthailand.com in this collection (site lists Facebook, TikTok, YouTube and LINE)."},
        "ufcvelvet_th": {"displayed": "310", "approx": 310, "following": 5, "posts": 231, "title": "UFC VELVET", "official_evidence": "Linked from ufcrefreshcoco.com as the Velvet (plant milk) account, a sister line not the Refresh coconut-water page."},
    }

    # TikTok followers from Playwright
    tt_fol = {}
    for rec in profiles["tiktok"]:
        tt_fol[rec["handle"]] = {
            "approx": rec.get("followers"),
            "displayed": str(rec.get("followers")) if rec.get("followers") is not None else None,
            "url": rec["url"],
        }

    # Facebook followers from www/plugin text
    fb_fol = {}
    for rec in profiles["facebook"]:
        blob = (rec.get("www_text") or "") + "\n" + (rec.get("plugin_text") or "")
        m = re.search(r"ผู้ติดตาม\s*([\d.,]+\s*(?:พัน|หมื่น|แสน|ล้าน)?)", blob)
        disp, num = thai_count(m.group(0)) if m else (None, None)
        if m:
            disp = m.group(0).strip()
        fb_fol[rec["slug"]] = {
            "displayed": disp,
            "approx": num,
            "rounded": bool(disp and re.search(r"พัน|หมื่น|แสน|ล้าน|K|M", disp or "")),
            "url": rec["url"],
            "page_title": (rec.get("www_title") or "").split("|")[0].strip(),
        }

    # Facebook posts
    plugin_names = {
        "DoikhamFP": ["ดอยคำ - Doi Kham"],
        "Chabaaofficial": ["CHABAA"],
        "ufcrefreshcoco": ["UFC Coconut Water"],
        "ifofficialTH": ["อีฟ - if"],
        "CocomaxThailand": ["Cocomax Thailand"],
        "CocoMAXLive": ["cocomax, coconut water"],
        "CHAOKOH.TH": ["Chaokoh"],
        "dutchmillgroup.thailand": ["Dutch Mill Group"],
        "DutchieYoghurt": ["DUTCHIE YOGHURT | ดัชชี่ โยเกิร์ต", "DUTCHIE YOGHURT"],
        "ForemostThailand": ["Foremost Thailand"],
    }
    fb_posts = []
    for rec in profiles["facebook"]:
        brand = rec["brand"]
        slug = rec["slug"]
        names = plugin_names.get(slug, [slug])
        fb_posts.extend(parse_plugin(rec.get("plugin_text") or "", brand, slug, names, collected))

    # Manual www latest posts where plugin was a login wall (Malee, Tipco) or to attach absolute timestamps
    www_extra = [
        {
            "brand": "Malee",
            "platform": "facebook",
            "date": "2026-11-26",
            "datetime_ict": "2026-11-26T09:00:00+07:00",
            "date_precision": "exact_from_page",
            "caption": "เปิดโหมดดีๆกับมาลี โคโค่ เติมความสดชื่นพร้อมโปรลดอย่างแรง 7 วันเท่านั้นที่ 7-Eleven",
            "url": "https://www.facebook.com/MaleeSociety/",
            "permalink_known": False,
            "reactions": 61,
            "comments": 1,
            "shares": None,
            "likes": None,
            "views": None,
            "format": "post",
            "in_window": True,
            "source": "facebook_www_public_header_without_login",
        },
        {
            "brand": "Tipco",
            "platform": "facebook",
            "date": "2026-11-30",
            "datetime_ict": "2026-11-30T09:00:00+07:00",
            "date_precision": "exact_from_page",
            "caption": "Just Squeezed by TIPCO พร้อมเหล่าแก๊งหัวผลไม้ น้องสับปะรดและน้องทับทิม ออกไปบุก 3 ย่านใจกลางกรุง ทั้งสีลม ช่องนนทรี และอโศก ส่งต่อความสดชื่นให้ชาวออฟฟิศและคนเมืองได้เปิ",
            "caption_truncated": True,
            "url": "https://www.facebook.com/Tipco.HealthSociety/",
            "permalink_known": False,
            "reactions": 10,
            "comments": None,
            "shares": None,
            "likes": None,
            "views": None,
            "format": "post",
            "in_window": True,
            "source": "facebook_www_public_header_without_login",
        },
    ]
    fb_posts.extend(www_extra)

    # TikTok posts
    tt_map = {
        "malee_onlinestore": "Malee",
        "tipco_online": "Tipco",
        "doikham_official": "Doi Kham",
        "chabaajuice": "Chabaa",
        "asiaticshop": "Cocomax",
        "foremostthailand": "Foremost",
        "dutchmill_yoghurtdrink": "Dutch Mill",
        "dutchmill_milk_official": "Dutch Mill",
        "dutchmilldelivery": "Dutch Mill",
        "if_thailand_official": "if",
    }
    tt_handle = {
        "malee_onlinestore": "malee_onlinestore",
        "tipco_online": "tipco.online",
        "doikham_official": "doikham.official",
        "chabaajuice": "chabaajuice",
        "asiaticshop": "asiaticshop",
        "foremostthailand": "foremostthailand",
        "dutchmill_yoghurtdrink": "dutchmill.yoghurtdrink",
        "dutchmill_milk_official": "dutchmill.milk.official",
        "dutchmilldelivery": "dutchmilldelivery",
        "if_thailand_official": "if_thailand_official",
    }
    tt_posts = []
    for stem, brand in tt_map.items():
        p = RAW / "tiktok" / f"{stem}.txt"
        if p.exists():
            posts = parse_tiktok_file(p, brand, tt_handle[stem])
            for x in posts:
                x["account"] = tt_handle[stem]
            tt_posts.extend(posts)

    # X posts (IF in window; others last-seen only)
    x_posts = [
        {
            "brand": "if",
            "platform": "x",
            "date": "2026-11-20",
            "datetime_ict": "2026-11-20T09:05:00+07:00",
            "date_precision": "exact",
            "caption": "พี่จ้าน อีฟ Global Brand Ambassador อยู่ที่ไหนกันนะ? 🔍🥹 #drinkIf #ifCoconutWater #XiaoZhanIFGlobalBrandAmbassador #เซียวจ้าน #DrinkifWithXiaoZhan",
            "url": "https://x.com/IF_OfficialTH/status/2123598452663714055",
            "permalink_known": True,
            "likes": 751,
            "comments": 14,
            "shares": 699,
            "views": 11301,
            "reactions": None,
            "format": "video",
            "in_window": True,
            "source": "x_official_api_public_posts",
            "handle": "IF_OfficialTH",
        },
        {
            "brand": "if",
            "platform": "x",
            "date": "2026-11-16",
            "datetime_ict": "2026-11-16T09:05:00+07:00",
            "date_precision": "exact",
            "caption": "แค่ได้เติมความสดชื่นสักนิด ก็ทำให้วันธรรมดาพิเศษขึ้นได้! 🥥💙 สดชื่นไปพร้อมกับ พี่จ้าน อีฟ Global Brand Ambassador และ อีฟ น้ำมะพร้าวน้ำหอม Drink IF. IF Moment. All About This Moment. 💙 #drinkIf #ifCoconutWater #XiaoZhanIFGlobalBrandAmbassador #เซียวจ้าน #DrinkifWithXiaoZhan",
            "url": "https://x.com/IF_OfficialTH/status/2122148900932870385",
            "permalink_known": True,
            "likes": 1261,
            "comments": 19,
            "shares": 1102,
            "views": 16720,
            "reactions": None,
            "format": "image",
            "in_window": True,
            "source": "x_official_api_public_posts",
            "handle": "IF_OfficialTH",
        },
    ]

    # attach themes/hashtags
    all_posts = fb_posts + tt_posts + x_posts
    for p in all_posts:
        cap = p.get("caption") or ""
        p["hashtags"] = hashtags(cap)
        p["themes"] = themes_from(cap)

    brands = [
        {
            "id": "malee",
            "name": "Malee",
            "name_th": "มาลี",
            "category": "Juice / coconut water · น้ำผลไม้ / น้ำมะพร้าว",
            "role": "ours",
            "website": "https://www.malee.co.th/",
            "accounts": [
                {"platform": "facebook", "handle": "MaleeSociety", "url": "https://www.facebook.com/MaleeSociety/", "official": True, "evidence": "Linked from malee.co.th/home. Verified page badge visible on the public header.", "followers": fb_fol.get("MaleeSociety"), "verified": True},
                {"platform": "instagram", "handle": "malee_thailand", "url": "https://www.instagram.com/malee_thailand/", "official": True, "evidence": ig_og["malee_thailand"]["official_evidence"], "followers": {"displayed": "8,653", "approx": 8653, "rounded": False, "posts": 126}},
                {"platform": "tiktok", "handle": "malee_onlinestore", "url": "https://www.tiktok.com/@malee_onlinestore", "official": True, "evidence": "Linked from malee.co.th/home.", "followers": tt_fol.get("malee_onlinestore")},
            ],
        },
        {
            "id": "tipco",
            "name": "Tipco",
            "name_th": "ทิปโก้",
            "category": "Juice · น้ำผลไม้",
            "role": "competitor",
            "website": "https://www.tipco.net/",
            "accounts": [
                {"platform": "facebook", "handle": "Tipco.HealthSociety", "url": "https://www.facebook.com/Tipco.HealthSociety/", "official": True, "evidence": "Linked from tipco.net.", "followers": fb_fol.get("Tipco.HealthSociety")},
                {"platform": "instagram", "handle": "tipco.online", "url": "https://www.instagram.com/tipco.online/", "official": True, "evidence": "Linked from tipco.net.", "followers": {"displayed": "7,151", "approx": 7151, "posts": 484}},
                {"platform": "instagram", "handle": "tipco.official", "url": "https://www.instagram.com/tipco.official/", "official": True, "evidence": "Active campaign account; not the Instagram URL currently on tipco.net.", "followers": {"displayed": "1,824", "approx": 1824, "posts": 462}, "note": "Secondary Instagram beside @tipco.online."},
                {"platform": "tiktok", "handle": "tipco.online", "url": "https://www.tiktok.com/@tipco.online", "official": True, "evidence": "Matches the corporate Instagram handle and earlier public snapshot.", "followers": tt_fol.get("tipco.online")},
                {"platform": "x", "handle": "Tipcoonline", "url": "https://x.com/Tipcoonline", "official": True, "evidence": "Linked from tipco.net.", "followers": {"displayed": "1,219", "approx": 1219, "rounded": False}, "last_post": "2026-08-28", "posts_in_window": 0},
            ],
        },
        {
            "id": "doi-kham",
            "name": "Doi Kham",
            "name_th": "ดอยคำ",
            "category": "Juice · น้ำผลไม้",
            "role": "competitor",
            "website": "https://www.doikham.co.th/",
            "accounts": [
                {"platform": "facebook", "handle": "DoikhamFP", "url": "https://www.facebook.com/DoikhamFP", "official": True, "evidence": "Linked from doikham.co.th.", "followers": fb_fol.get("DoikhamFP")},
                {"platform": "instagram", "handle": "doikham.official", "url": "https://www.instagram.com/doikham.official/", "official": True, "evidence": "Linked from doikham.co.th.", "followers": {"displayed": "18K", "approx": 18000, "rounded": True, "posts": 1296}},
                {"platform": "tiktok", "handle": "doikham.official", "url": "https://www.tiktok.com/@doikham.official", "official": True, "evidence": "Linked from doikham.co.th.", "followers": tt_fol.get("doikham.official")},
                {"platform": "x", "handle": "DoikhamFP", "url": "https://x.com/DoikhamFP", "official": True, "evidence": "Verified business account; handle matches the official Facebook page.", "followers": {"displayed": "4,024", "approx": 4024}, "verified": True, "last_post": "2026-03-13", "posts_in_window": 0},
            ],
        },
        {
            "id": "chabaa",
            "name": "Chabaa",
            "name_th": "ชบา",
            "category": "Juice / coconut water · น้ำผลไม้ / น้ำมะพร้าว",
            "role": "competitor",
            "website": None,
            "accounts": [
                {"platform": "facebook", "handle": "Chabaaofficial", "url": "https://www.facebook.com/Chabaaofficial", "official": True, "evidence": "Listed on Chabaa's public Sale Here brand page.", "followers": fb_fol.get("Chabaaofficial")},
                {"platform": "instagram", "handle": "chabaajuice", "url": "https://www.instagram.com/chabaajuice/", "official": True, "evidence": "Listed on Chabaa's public Sale Here brand page; profile title is Chabaaofficial.", "followers": {"displayed": "5,366", "approx": 5366, "posts": 550}},
                {"platform": "tiktok", "handle": "chabaajuice", "url": "https://www.tiktok.com/@chabaajuice", "official": True, "evidence": "Listed on Chabaa's public Sale Here brand page; display name CHABAA Juice.", "followers": tt_fol.get("chabaajuice")},
                {"platform": "x", "handle": "chabaabangkok", "url": "https://x.com/chabaabangkok", "official": True, "evidence": "Listed on Chabaa's public Sale Here brand page; also referenced on the Facebook plugin header.", "followers": {"displayed": "2,575", "approx": 2575}, "verified": True, "last_post": "2026-05-22", "posts_in_window": 0},
            ],
        },
        {
            "id": "ufc-refresh",
            "name": "UFC Refresh",
            "name_th": "ยูเอฟซี รีเฟรช",
            "category": "Coconut water · น้ำมะพร้าว",
            "role": "competitor",
            "website": "https://ufcrefreshcoco.com/",
            "accounts": [
                {"platform": "facebook", "handle": "ufcrefreshcoco", "url": "https://www.facebook.com/ufcrefreshcoco", "official": True, "evidence": "Linked from ufcrefreshcoco.com.", "followers": fb_fol.get("ufcrefreshcoco"), "note": "Visible timeline in this collection is English-language and older than the 30-day window."},
                {"platform": "instagram", "handle": "ufcvelvet_th", "url": "https://www.instagram.com/ufcvelvet_th/", "official": True, "evidence": "Linked from ufcrefreshcoco.com as UFC Velvet Thailand (plant milk), a sister line.", "followers": {"displayed": "310", "approx": 310, "posts": 231}, "note": "Sister brand, not the Refresh coconut-water account. @ufcrefreshcoco Instagram could not be confirmed in this collection."},
                {"platform": "tiktok", "handle": None, "url": None, "official": False, "evidence": "No official TikTok handle was confirmed. @ufcrefreshcoco and @ufcrefresh did not resolve as public TikTok users via yt-dlp.", "blocked": True},
            ],
        },
        {
            "id": "if",
            "name": "if",
            "name_th": "อีฟ",
            "category": "Coconut water · น้ำมะพร้าว",
            "role": "competitor",
            "website": "https://www.iffamily.com/th",
            "accounts": [
                {"platform": "facebook", "handle": "ifofficialTH", "url": "https://www.facebook.com/ifofficialTH", "official": True, "evidence": "Linked from iffamily.com.", "followers": fb_fol.get("ifofficialTH")},
                {"platform": "instagram", "handle": "iffruitamin", "url": "https://www.instagram.com/iffruitamin/", "official": True, "evidence": "Linked from iffamily.com.", "followers": None, "note": "Official-site link. Public follower counts were not available in this collection (Instagram returned a login page)."},
                {"platform": "tiktok", "handle": "if_thailand_official", "url": "https://www.tiktok.com/@if_thailand_official", "official": True, "evidence": "Public display name is if-อีฟ; recent videos are in Thai about if products. Not listed in the iffamily.com footer in this collection (footer lists Facebook and Instagram).", "followers": tt_fol.get("if_thailand_official")},
                {"platform": "x", "handle": "IF_OfficialTH", "url": "https://x.com/IF_OfficialTH", "official": True, "evidence": "Account name อีฟ - IF; bio links the official Thai Facebook page.", "followers": {"displayed": "2,623", "approx": 2623}},
            ],
        },
        {
            "id": "cocomax",
            "name": "Cocomax",
            "name_th": "โคโค่แม็ก",
            "category": "Coconut water · น้ำมะพร้าว",
            "role": "competitor",
            "website": "https://www.cocomax.com/",
            "accounts": [
                {"platform": "facebook", "handle": "CocomaxThailand", "url": "https://www.facebook.com/CocomaxThailand", "official": True, "evidence": "Linked from cocomax.com.", "followers": fb_fol.get("CocomaxThailand")},
                {"platform": "facebook", "handle": "CocoMAXLive", "url": "https://www.facebook.com/CocoMAXLive", "official": True, "evidence": "Also linked from cocomax.com. English-leaning page.", "followers": fb_fol.get("CocoMAXLive"), "note": "Secondary Facebook page."},
                {"platform": "instagram", "handle": "cocomax_live", "url": "https://www.instagram.com/cocomax_live/", "official": True, "evidence": "Linked from cocomax.com.", "followers": {"displayed": "5,627", "approx": 5627, "posts": 1376}},
                {"platform": "tiktok", "handle": "asiaticshop", "url": "https://www.tiktok.com/@asiaticshop", "official": True, "evidence": "Linked from cocomax.com as the company TikTok. Display name Asiatic Online Shop.", "followers": tt_fol.get("asiaticshop"), "note": "Company shop account, not a @cocomax handle. No videos in the last 30 days; latest collected videos are dated 23 and 17 Jul 2026."},
            ],
        },
        {
            "id": "chaokoh",
            "name": "Chaokoh",
            "name_th": "ชาวเกาะ",
            "category": "Coconut water / coconut milk · น้ำมะพร้าว / กะทิ",
            "role": "competitor",
            "website": "https://www.tcc-chaokoh.com/",
            "accounts": [
                {"platform": "facebook", "handle": "CHAOKOH.TH", "url": "https://www.facebook.com/CHAOKOH.TH", "official": True, "evidence": "Linked from tcc-chaokoh.com.", "followers": fb_fol.get("CHAOKOH.TH")},
                {"platform": "x", "handle": "Chaokohcoconut", "url": "https://x.com/Chaokohcoconut", "official": True, "evidence": "Linked from tcc-chaokoh.com.", "followers": {"displayed": "38", "approx": 38}, "note": "Inactive: 1 post and 0 media in the public account metrics. Not used as a live feed."},
                {"platform": "instagram", "handle": None, "official": False, "evidence": "No official Instagram was confirmed. A public @chaokoh.th profile titled สาวชาวเกาะ had only 16 followers and is not treated as official.", "blocked": False, "not_found_official": True},
                {"platform": "tiktok", "handle": None, "official": False, "evidence": "No official TikTok handle was confirmed. @chaokoh.th, @chaokoh and @chaokohcoconut did not resolve as public TikTok users via yt-dlp.", "not_found_official": True},
            ],
        },
        {
            "id": "dutch-mill",
            "name": "Dutch Mill",
            "name_th": "ดัชมิลล์",
            "category": "Dairy / yoghurt drink · นม / นมเปรี้ยว",
            "role": "competitor",
            "website": "https://www.dutchmill.co.th/",
            "accounts": [
                {"platform": "facebook", "handle": "dutchmillgroup.thailand", "url": "https://www.facebook.com/dutchmillgroup.thailand", "official": True, "evidence": "Linked from dutchmill.co.th.", "followers": fb_fol.get("dutchmillgroup.thailand"), "note": "Group page."},
                {"platform": "facebook", "handle": "DutchieYoghurt", "url": "https://www.facebook.com/DutchieYoghurt/", "official": True, "evidence": "Linked from dutchmill.co.th as the Dutchie yoghurt brand page.", "followers": fb_fol.get("DutchieYoghurt")},
                {"platform": "instagram", "handle": "dutchmill.yoghurtdrink", "url": "https://www.instagram.com/dutchmill.yoghurtdrink/", "official": True, "evidence": "Brand-named drinking-yoghurt account (10K followers). Not in the dutchmill.co.th footer in this collection.", "followers": {"displayed": "10K", "approx": 10000, "rounded": True, "posts": 182}},
                {"platform": "tiktok", "handle": "dutchmill.yoghurtdrink", "url": "https://www.tiktok.com/@dutchmill.yoghurtdrink", "official": True, "evidence": "Matches the drinking-yoghurt Instagram handle.", "followers": tt_fol.get("dutchmill.yoghurtdrink")},
                {"platform": "tiktok", "handle": "dutchmill.milk.official", "url": "https://www.tiktok.com/@dutchmill.milk.official", "official": True, "evidence": "Display name DutchMill Milk Official; recent videos promote Dutch Mill milk drinks.", "followers": tt_fol.get("dutchmill.milk.official"), "note": "Milk line, not the yoghurt-drink account."},
                {"platform": "tiktok", "handle": "dutchmilldelivery", "url": "https://www.tiktok.com/@dutchmilldelivery", "official": True, "evidence": "Linked from dutchmill.co.th.", "followers": tt_fol.get("dutchmilldelivery"), "note": "Delivery / e-commerce account. Very high posting cadence."},
            ],
        },
        {
            "id": "foremost",
            "name": "Foremost",
            "name_th": "โฟร์โมสต์",
            "category": "Dairy · นม",
            "role": "competitor",
            "website": "https://www.foremostthailand.com/",
            "accounts": [
                {"platform": "facebook", "handle": "ForemostThailand", "url": "https://www.facebook.com/ForemostThailand", "official": True, "evidence": "Linked from foremostthailand.com.", "followers": fb_fol.get("ForemostThailand")},
                {"platform": "tiktok", "handle": "foremostthailand", "url": "https://www.tiktok.com/@foremostthailand", "official": True, "evidence": "Linked from foremostthailand.com.", "followers": tt_fol.get("foremostthailand")},
                {"platform": "instagram", "handle": "foremostthailand", "url": "https://www.instagram.com/foremostthailand/", "official": "unconfirmed", "evidence": "Public profile titled Foremost Thailand. Not linked from foremostthailand.com in this collection.", "followers": {"displayed": "3,780", "approx": 3780, "posts": 252}},
                {"platform": "x", "handle": "ForemostTH", "url": "https://x.com/ForemostTH", "official": "unconfirmed", "evidence": "Public account named Foremost Thailand (67 followers). No posts were returned by the public X lookup in this collection.", "followers": {"displayed": "67", "approx": 67}, "posts_in_window": 0},
            ],
        },
    ]

    # Coverage
    coverage = [
        {"platform": "tiktok", "status": "collected", "method": "yt-dlp public profile listings from the box (no login), plus Playwright for follower counts.", "note": "Up to 40 most-recent public videos per confirmed handle. Follower counts from the public profile page on 30 Nov 2026. GitHub Actions is not used for this refresh because Facebook/Instagram need a headed box session and an empty run should not overwrite this file."},
        {"platform": "facebook", "status": "partial", "method": "Public Facebook page plugin timeline and public www page header, opened in headless Chrome with no login.", "note": "Follower counts were visible on every official page in this set. Full recent-post captions were collected for most competitor pages via the public page plugin. Malee and Tipco plugin views were login walls; only the latest post on each public www header was taken. Facebook did not expose stable post permalinks in this view, so post links go to the page. Engagement (reactions/comments/shares) is shown only when those numbers were visible. This is a public sample, not a complete census."},
        {"platform": "instagram", "status": "followers_only", "method": "Public og:description via a Googlebot user-agent, and Playwright on the first four profiles before a login wall.", "note": "Individual Instagram posts and engagement could not be collected without logging in. instaloader and yt-dlp also failed on unauthenticated profile listings. Follower and post totals are shown where og:description was public. Do not read blank Instagram feeds as proof of inactivity."},
        {"platform": "x", "status": "collected_where_official", "method": "Grok Bot public X lookup of official handles.", "note": "Only if (@IF_OfficialTH) posted in the last 30 days among the official X accounts checked. Tipco, Doi Kham and Chabaa official accounts are listed with their last public post date. Many Thai brands in this set are not active on X."},
    ]

    insights = [
        {
            "k": "tiktok-gap",
            "title_en": "Malee's official TikTok is quiet; Tipco and the dairy brands are not.",
            "title_th": "ติ๊กต็อกทางการของมาลียังเงียบ ขณะที่ทิปโก้และแบรนด์นมยังโพสต์",
            "body_en": "In this 30-day window (31 Oct–30 Nov 2026) @malee_onlinestore has 0 public videos. The newest collected video on that account is dated 15 Jul 2026. In the same window @tipco.online has 11 public videos, including two Just Squeezed clips dated 12 and 4 Nov with 187,400 and 175,000 views. Doi Kham (6), Chabaa (7), Foremost (7) and Dutch Mill yoghurt drink (3) also posted. This is a posting-cadence observation from public listings, not a claim about reach quality or spend.",
            "body_th": "ในหน้าต่าง 30 วันนี้ (31 ต.ค.–30 พ.ย. 2569) บัญชี @malee_onlinestore ไม่มีวิดีโอสาธารณะ คลิปล่าสุดที่เก็บได้ลงวันที่ 15 ก.ค. 2569 ช่วงเดียวกัน @tipco.online มี 11 คลิป รวม Just Squeezed สองคลิปวันที่ 12 และ 4 พ.ย. มียอดดู 187,400 และ 175,000 ครั้ง ดอยคำ ชบา โฟร์โมสต์ และนมเปรี้ยวดัชมิลล์ก็มีคลิปในหน้าต่างนี้ นี่คือข้อสังเกตเรื่องจังหวะการโพสต์จากรายการสาธารณะ ไม่ใช่ข้อสรุปเรื่องคุณภาพหรืองบโฆษณา",
        },
        {
            "k": "facebook-scale",
            "title_en": "Facebook is still where the large Thai followings sit. Doi Kham, Foremost and Chaokoh are bigger than Malee and Tipco on the pages we opened.",
            "title_th": "เฟซบุ๊กยังเป็นที่ที่มียอดผู้ติดตามใหญ่ ดอยคำ โฟร์โมสต์ และชาวเกาะใหญ่กว่ามาลีและทิปโก้ในเพจที่เปิดดู",
            "body_en": "Public headers on 30 Nov 2026 ICT showed about 230,000 followers on Malee (verified) and about 230,000 on Tipco Health Society. Doi Kham showed 630,000, Foremost 430,000 and Chaokoh 340,000. Malee's latest visible Facebook post (26 Nov, 09:00 ICT) was a 7-day Malee Coco discount at 7-Eleven (61 reactions and 1 comment on the visible snippet). Tipco's latest visible post, the same morning, was a Just Squeezed street activation with fruit-head characters in Silom, Chong Nonsi and Asok (10 reactions on the visible snippet).",
            "body_th": "ส่วนหัวสาธารณะวันที่ 30 พ.ย. 2569 เวลาไทย แสดงผู้ติดตามราว 230,000 คนบนเพจมาลี (มีเครื่องหมายยืนยัน) และราว 230,000 บน Tipco Health Society ดอยคำแสดง 630,000 โฟร์โมสต์ 430,000 และชาวเกาะ 340,000 โพสต์เฟซบุ็กล่าสุดของมาลีที่เห็นได้ (26 พ.ย. 09:00 น.) คือโปรมาลีโคโค่ 7 วันที่ 7-Eleven (61 ความรู้สึก 1 ความคิดเห็นในข้อความที่เห็น) โพสต์ล่าสุดของทิปโก้เช้าวันเดียวกันคือกิจกรรม Just Squeezed ตัวละครหัวผลไม้ที่ย่านสีลม ช่องนนทรี และอโศก (10 ความรู้สึกในข้อความที่เห็น)",
        },
        {
            "k": "if-x",
            "title_en": "if is the only coconut/juice rival with strong official X posts in this window.",
            "title_th": "อีฟเป็นคู่แข่งน้ำมะพร้าว/น้ำผลไม้รายเดียวที่มีโพสต์ X ทางการที่ค่อนข้างแรงในรอบนี้",
            "body_en": "@IF_OfficialTH posted twice in the window, both Xiao Zhan ambassador films: 16 Nov (1,261 likes, 1,102 reposts, 16,720 views) and 20 Nov (751 likes, 699 reposts, 11,301 views). Official X accounts for Tipco, Doi Kham and Chabaa had 0 posts in the same 30 days. Their last public posts were 28 Aug 2026 (Tipco, NFC orange / 7-Eleven), 22 May 2026 (Chabaa, LingLing gift set) and 13 Mar 2026 (Doi Kham, a warning about fake pages).",
            "body_th": "@IF_OfficialTH โพสต์ 2 ครั้งในหน้าต่างนี้ ทั้งคู่เป็นคลิปพรีเซ็นเตอร์เซียวจ้าน: 16 พ.ย. (ถูกใจ 1,261 รีโพสต์ 1,102 ยอดดู 16,720) และ 20 พ.ย. (ถูกใจ 751 รีโพสต์ 699 ยอดดู 11,301) บัญชี X ทางการของทิปโก้ ดอยคำ และชบาไม่มีโพสต์ใน 30 วันเดียวกัน โพสต์สาธารณะล่าสุดคือ 28 ส.ค. 2569 (ทิปโก้ น้ำส้ม NFC / 7-Eleven) 22 พ.ค. 2569 (ชบา กิฟต์เซ็ต LingLing) และ 13 มี.ค. 2569 (ดอยคำ เตือนเพจปลอม)",
        },
        {
            "k": "dairy-reach",
            "title_en": "Dutch Mill and Foremost show what high-reach short video and pack promos look like in dairy.",
            "title_th": "ดัชมิลล์และโฟร์โมสต์ทำให้เห็นคลิปสั้นยอดดูสูงและโปรยกแพ็กในกลุ่มนม",
            "body_en": "On TikTok, @dutchmill.yoghurtdrink (about 72,000 followers) had clips in the window dated 4 Nov (908,400 views, fruit pieces in the drink) and 23 Nov (442,500 views, an upgraded formula). @foremostthailand has about 274,900 followers; its 11–12 Nov clips about an 11.11 campaign are in the 26,900–27,300 view range in this listing. A Foremost Facebook plugin post about a Lotus 6-pack at 59 baht (26 Nov–2 Dec) showed 401 reactions. @dutchmilldelivery, linked from the corporate site, posted 31 public videos in 30 days.",
            "body_th": "บนติ๊กต็อก @dutchmill.yoghurtdrink (ผู้ติดตามราว 72,000) มีคลิปในหน้าต่างนี้วันที่ 4 พ.ย. (ยอดดู 908,400 ชิ้นผลไม้ในเครื่องดื่ม) และ 23 พ.ย. (ยอดดู 442,500 สูตรอัปเกรด) @foremostthailand มีผู้ติดตามราว 274,900 คลิป 11–12 พ.ย. เรื่องแคมเปญ 11.11 มียอดดูราว 26,900–27,300 ในรายการนี้ โพสต์เฟซบุ๊กโฟร์โมสต์เรื่องแพ็ก 6 ที่โลตัส ราคา 59 บาท (26 พ.ย.–2 ธ.ค.) แสดง 401 ความรู้สึก บัญชี @dutchmilldelivery ซึ่งลิงก์จากเว็บบริษัท โพสต์วิดีโอสาธารณะ 31 คลิปใน 30 วัน",
        },
        {
            "k": "coconut-fb",
            "title_en": "Coconut-water rivals were busy on Facebook in late November, with flavour votes, a price promo and new-line hooks.",
            "title_th": "คู่แข่งน้ำมะพร้าวขยันบนเฟซบุ๊กช่วงปลายพฤศจิกายน ทั้งโหวตรส โปรราคา และ hook สายใหม่",
            "body_en": "On the public if Facebook timeline, a 29 Nov post asked followers to choose a new flavour, a 28 Nov post announced a third Superbrands 2026 award, and a 26 Nov post promoted if herbal drink 350 ml, 2 bottles for 21 baht for 7 days only. Cocomax Thailand posted the same day this was collected about a Brake Plus line and a Billkin hook. Chaokoh (about 340,000 Facebook followers) posted coconut-water benefits and coconut-milk cooking tips. UFC Refresh's visible Facebook sample in this collection is older and in English (latest dated post 8 Aug), closer to export and a K-drama mention than to Thai retail promotions.",
            "body_th": "บนไทม์ไลน์เฟซบุ๊กสาธารณะของอีฟ โพสต์ 29 พ.ย. ชวนเลือกสสรสใหม่ โพสต์ 28 พ.ย. ประกาศรางวัล SUPERBRANDS 2026 ปีที่ 3 และโพสต์ 26 พ.ย. โปรน้ำสมุนไพร 350 มล. 2 ขวด 21 บาท 7 วันเท่านั้น โคโค่แม็กโพสต์วันเก็บข้อมูลเรื่องสาย Brake Plus และ hook บิวกิ้น ชาวเกาะ (ผู้ติดตามเฟซบุ๊กราว 340,000) โพสต์คุณประโยชน์น้ำมะพร้าวและเคล็ดลับกะทิ ตัวอย่างเฟซบุ๊ก UFC Refresh ในรอบนี้เก่ากว่าและเป็นภาษาอังกฤษ (โพสต์ล่าสุดที่ลงวันที่ 8 ส.ค.) ใกล้เคียงงานส่งออกและการกล่าวถึงซีรีส์เกาหลี มากกว่าโปรค้าปลีกไทย",
        },
    ]

    # counts
    def counts_for(brand_name, account=None):
        rows = [p for p in all_posts if p.get("brand") == brand_name]
        if account:
            rows = [p for p in rows if p.get("account") == account or p.get("handle") == account]
        return rows

    payload = {
        "schema_version": 1,
        "title": "Malee competitor social watch",
        "collected_at": collected.isoformat(timespec="seconds"),
        "collected_at_label": collected.strftime("%-d %b %Y, %H:%M") + " ICT (Bangkok time, UTC+7)",
        "timezone": "Asia/Bangkok",
        "window_days": 30,
        "window_start": WINDOW_START.date().isoformat(),
        "window_end": "2026-11-30",
        "disclaimer": "Public pages only, no login and no paid APIs. Figures are what was visible at collection time, not a complete census, and not official reports by these companies. Facebook post links go to the page when a permalink was not exposed. Instagram posts were not collected in this run. Health or nutrition lines in competitor captions are their claims, not verified here, and should be checked with Legal (อย.) before any Malee response. This section is analysis of collected public posts, not investment advice and not a recommendation to copy a claim.",
        "disclaimer_th": "เก็บจากหน้าสาธารณะเท่านั้น ไม่ได้เข้าสู่ระบบและไม่ได้ใช้ API เสียเงิน ตัวเลขคือสิ่งที่เห็นตอนเก็บ ไม่ใช่สำมะโนสมบูรณ์ และไม่ใช่รายงานทางการของบริษัทเหล่านี้ ลิงก์โพสต์เฟซบุ๊กชี้ไปที่เพจเมื่อไม่มี permalink รอบนี้ยังไม่ได้เก็บโพสต์อินสตาแกรม ข้อความสุขภาพในแคปชันคู่แข่งเป็นข้อความของเขา ยังไม่ได้ตรวจสอบที่นี่ และควรให้ฝ่ายกฎหมาย (อย.) ดูก่อนที่มาลีจะตอบ ส่วนนี้เป็นการวิเคราะห์จากโพสต์สาธารณะที่เก็บได้ ไม่ใช่คำแนะนำการลงทุน และไม่ใช่คำแนะนำให้เลียนแบบข้อความอ้างสรรพคุณ",
        "brands": brands,
        "posts": all_posts,
        "coverage": coverage,
        "insights": insights,
        "counts": {},
    }

    # summary counts
    counts = {}
    for b in brands:
        name = b["name"]
        c = {"facebook": 0, "tiktok": 0, "instagram": 0, "x": 0}
        for p in all_posts:
            if p.get("brand") == name and p.get("in_window"):
                plat = p["platform"]
                if plat in c:
                    c[plat] += 1
        counts[name] = c
    payload["counts"] = counts

    out = ROOT / "data" / "competitors.json"
    out.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    js = ROOT / "src" / "comp-data.js"
    js.write_text("window.SI_COMP_SOCIAL = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print("wrote", out, "posts", len(all_posts), "bytes", out.stat().st_size)
    print("in_window", sum(1 for p in all_posts if p.get("in_window")))
    print("counts", json.dumps(counts, ensure_ascii=False, indent=2))
    print("fb posts parsed", sum(1 for p in all_posts if p["platform"]=="facebook"), "in_window", sum(1 for p in all_posts if p["platform"]=="facebook" and p.get("in_window")))


if __name__ == "__main__":
    main()
