#!/usr/bin/env python3
"""Collect public profile stats (and any visible posts) from TikTok, Facebook and Instagram.
No login. Real data only. Run from the box, not assumed to work on GitHub Actions.
"""
from __future__ import annotations

import json
import os
import re
import time
from pathlib import Path
from datetime import datetime, timezone, timedelta
from html import unescape

# Raw output folder. Set MALEE_RAW to keep each weekly run separate.
OUT = Path(os.environ.get("MALEE_RAW", "/tmp/malee-comp-research")) / "pw"
FB_POSTS_JS = (Path(__file__).resolve().parent / "fb_posts.js").read_text()
OUT.mkdir(parents=True, exist_ok=True)
ICT = timezone(timedelta(hours=7))

TIKTOK = [
    ("Malee", "malee_onlinestore"),
    ("Tipco", "tipco.online"),
    ("Doi Kham", "doikham.official"),
    ("Chabaa", "chabaajuice"),
    ("Cocomax", "asiaticshop"),
    ("Foremost", "foremostthailand"),
    ("Dutch Mill", "dutchmill.yoghurtdrink"),
    ("Dutch Mill", "dutchmill.milk.official"),
    ("Dutch Mill", "dutchmilldelivery"),
    ("if", "if_thailand_official"),
]

FACEBOOK = [
    ("Malee", "https://www.facebook.com/MaleeSociety/", "MaleeSociety"),
    ("Tipco", "https://www.facebook.com/Tipco.HealthSociety/", "Tipco.HealthSociety"),
    ("Doi Kham", "https://www.facebook.com/DoikhamFP", "DoikhamFP"),
    ("Chabaa", "https://www.facebook.com/Chabaaofficial", "Chabaaofficial"),
    ("UFC Refresh", "https://www.facebook.com/ufcrefreshcoco", "ufcrefreshcoco"),
    ("if", "https://www.facebook.com/ifofficialTH", "ifofficialTH"),
    ("Cocomax", "https://www.facebook.com/CocomaxThailand", "CocomaxThailand"),
    ("Cocomax", "https://www.facebook.com/CocoMAXLive", "CocoMAXLive"),
    ("Chaokoh", "https://www.facebook.com/CHAOKOH.TH", "CHAOKOH.TH"),
    ("Dutch Mill", "https://www.facebook.com/dutchmillgroup.thailand", "dutchmillgroup.thailand"),
    ("Dutch Mill", "https://www.facebook.com/DutchieYoghurt/", "DutchieYoghurt"),
    ("Foremost", "https://www.facebook.com/ForemostThailand", "ForemostThailand"),
]

INSTAGRAM = [
    ("Malee", "malee_thailand"),
    ("Tipco", "tipco.official"),
    ("Tipco", "tipco.online"),
    ("Doi Kham", "doikham.official"),
    ("Chabaa", "chabaajuice"),
    ("UFC Refresh", "ufcrefreshcoco"),
    ("UFC Velvet", "ufcvelvet_th"),
    ("if", "iffruitamin"),
    ("if", "ifofficialth"),
    ("Cocomax", "cocomax_live"),
    ("Chaokoh", "chaokoh.th"),
    ("Chaokoh", "chaokoh"),
    ("Dutch Mill", "dutchmill.yoghurtdrink"),
    ("Foremost", "foremostthailand"),
]


def parse_count(text: str | None):
    if not text:
        return None, None
    t = text.strip().replace(",", "").replace(" ", "")
    displayed = text.strip()
    m = re.search(r"([\d.]+)\s*([KkMmพันล้านบานท]|K|M)?", text.replace(",", ""))
    # Thai พัน / ล้าน
    raw = re.sub(r"[^\d.KMkmพันล้าน]", "", text)
    # simpler: find first number with optional suffix
    m = re.search(r"([\d]+(?:[.,]\d+)?)\s*(K|M|k|m|พัน|ล้าน)?", text)
    if not m:
        return displayed, None
    n = float(m.group(1).replace(",", ""))
    suf = (m.group(2) or "").lower()
    if suf in ("k", "พัน"):
        n *= 1000
    elif suf in ("m", "ล้าน"):
        n *= 1_000_000
    return displayed, int(n) if n >= 1 else n


def tiktok_from_html(html: str):
    # __UNIVERSAL_DATA_FOR_REHYDRATION__
    out = {"followers": None, "followers_displayed": None, "likes": None, "videos": None, "nickname": None, "bio": None, "verified": None, "raw_keys": []}
    m = re.search(r'<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>(.*?)</script>', html, re.S)
    if m:
        try:
            data = json.loads(m.group(1))
            # typical path
            def find_user(obj, path=""):
                if isinstance(obj, dict):
                    if "followerCount" in obj and ("uniqueId" in obj or "nickname" in obj or "heartCount" in obj or "videoCount" in obj):
                        return obj
                    for k, v in obj.items():
                        r = find_user(v, path + "/" + k)
                        if r:
                            return r
                elif isinstance(obj, list):
                    for i, v in enumerate(obj[:30]):
                        r = find_user(v, path + f"[{i}]")
                        if r:
                            return r
                return None
            user = find_user(data)
            if user:
                out["followers"] = user.get("followerCount")
                out["followers_displayed"] = str(user.get("followerCount"))
                out["likes"] = user.get("heartCount") or user.get("heart")
                out["videos"] = user.get("videoCount")
                out["nickname"] = user.get("nickname")
                out["bio"] = user.get("signature")
                out["verified"] = user.get("verified")
                out["unique_id"] = user.get("uniqueId")
                return out
        except Exception as e:
            out["parse_error"] = str(e)
    # visible fallback
    text = re.sub(r"<script[\s\S]*?</script>", " ", html)
    text = re.sub(r"<[^>]+>", "\n", text)
    lines = [unescape(x).strip() for x in text.splitlines() if x.strip()]
    out["visible_sample"] = lines[:40]
    blob = " ".join(lines)
    m = re.search(r"([\d.,]+)\s*(K|M|k|m)?\s*(Followers|ผู้ติดตาม)", blob)
    if m:
        disp, num = parse_count(m.group(0))
        out["followers_displayed"] = disp
        out["followers"] = num
    return out


def extract_visible(html: str, limit=60):
    text = re.sub(r"<script[\s\S]*?</script>", " ", html)
    text = re.sub(r"<style[\s\S]*?</style>", " ", text)
    text = re.sub(r"<[^>]+>", "\n", text)
    lines = [unescape(x).strip() for x in text.splitlines() if x.strip()]
    # drop very generic chrome
    skip = {"log in", "login", "sign up", "allow all cookies", "cookie", " instagram ", "facebook"}
    return [L for L in lines if L.lower() not in skip][:limit]


def main():
    from playwright.sync_api import sync_playwright

    results = {
        "collected_at": datetime.now(ICT).isoformat(timespec="seconds"),
        "tiktok": [],
        "facebook": [],
        "instagram": [],
        "errors": [],
    }

    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            executable_path="/usr/bin/google-chrome",
            args=["--disable-blink-features=AutomationControlled", "--no-sandbox", "--disable-dev-shm-usage"],
        )
        context = browser.new_context(
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            locale="th-TH",
            timezone_id="Asia/Bangkok",
            viewport={"width": 1400, "height": 900},
        )
        page = context.new_page()
        page.set_default_timeout(25000)

        # ---- TikTok ----
        for brand, handle in TIKTOK:
            url = f"https://www.tiktok.com/@{handle}"
            rec = {"brand": brand, "handle": handle, "url": url, "ok": False}
            try:
                resp = page.goto(url, wait_until="domcontentloaded")
                time.sleep(3.5)
                # try dismiss cookie
                for sel in ["button:has-text('Accept')", "button:has-text('Allow all')", "button:has-text('ยอมรับ')"]:
                    try:
                        page.locator(sel).first.click(timeout=800)
                    except Exception:
                        pass
                time.sleep(1.0)
                html = page.content()
                (OUT / f"tt-{handle.replace('.','_')}.html").write_text(html)
                rec.update(tiktok_from_html(html))
                rec["title"] = page.title()
                rec["status"] = resp.status if resp else None
                rec["visible"] = extract_visible(html, 30)
                rec["ok"] = rec.get("followers") is not None or bool(rec.get("followers_displayed"))
                print(f"TT @{handle} fol={rec.get('followers')} visfol={rec.get('followers_displayed')} nick={rec.get('nickname')} title={rec.get('title')}")
            except Exception as e:
                rec["error"] = str(e)
                results["errors"].append({"platform": "tiktok", "handle": handle, "error": str(e)})
                print(f"TT @{handle} ERR {e}")
            results["tiktok"].append(rec)

        # ---- Facebook: page plugin first (often works without login), then www ----
        for brand, url, slug in FACEBOOK:
            rec = {"brand": brand, "slug": slug, "url": url, "ok": False, "posts": []}
            plugin = (
                "https://www.facebook.com/plugins/page.php?href="
                + __import__("urllib.parse").parse.quote(url, safe="")
                + "&tabs=timeline&width=500&height=2000&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=false"
            )
            try:
                resp = page.goto(plugin, wait_until="domcontentloaded")
                time.sleep(5)
                for _ in range(8):
                    page.mouse.move(300, 800)
                    page.mouse.wheel(0, 1500)
                    time.sleep(1.2)
                try:
                    rec["plugin_posts"] = page.evaluate(FB_POSTS_JS)
                except Exception as e:
                    rec["plugin_posts"] = []
                    rec["plugin_posts_error"] = str(e)
                html = page.content()
                (OUT / f"fbplugin-{slug}.html").write_text(html)
                vis = extract_visible(html, 80)
                rec["plugin_title"] = page.title()
                rec["plugin_status"] = resp.status if resp else None
                rec["plugin_visible"] = vis
                rec["plugin_text"] = page.inner_text("body")[:4000]
                # follower-like
                blob = rec["plugin_text"]
                m = re.search(r"([\d.,]+)\s*(K|M|พัน|ล้าน|k|m)?\s*(followers|ผู้ติดตาม)", blob, re.I)
                if m:
                    disp, num = parse_count(m.group(0))
                    rec["followers_displayed"] = disp
                    rec["followers"] = num
                rec["ok"] = "Log in" not in blob[:200] or "followers" in blob.lower() or "ผู้ติดตาม" in blob
                print(f"FB plugin {slug} ok={rec['ok']} fol={rec.get('followers_displayed')} text0={blob[:120]!r}")
            except Exception as e:
                rec["plugin_error"] = str(e)
                print(f"FB plugin {slug} ERR {e}")

            # also try www page briefly
            try:
                resp = page.goto(url, wait_until="domcontentloaded")
                time.sleep(3)
                # close login dialog if present
                for sel in [
                    "[aria-label='Close']",
                    "[aria-label='ปิด']",
                    "div[role=dialog] [aria-label='Close']",
                    "button:has-text('Not now')",
                    "button:has-text('Decline optional')",
                    "button:has-text('Allow all')",
                ]:
                    try:
                        page.locator(sel).first.click(timeout=700)
                    except Exception:
                        pass
                time.sleep(1)
                try:
                    rec["www_posts"] = page.evaluate(FB_POSTS_JS)
                except Exception as e:
                    rec["www_posts"] = []
                    rec["www_posts_error"] = str(e)
                html = page.content()
                (OUT / f"fbwww-{slug}.html").write_text(html)
                rec["www_title"] = page.title()
                rec["www_status"] = resp.status if resp else None
                rec["www_text"] = page.inner_text("body")[:3500]
                rec["www_visible"] = extract_visible(html, 50)
                blob = rec["www_text"]
                if not rec.get("followers"):
                    m = re.search(r"([\d.,]+)\s*(K|M|พัน|ล้าน|k|m)?\s*(followers|ผู้ติดตาม)", blob, re.I)
                    if m:
                        disp, num = parse_count(m.group(0))
                        rec["followers_displayed"] = disp
                        rec["followers"] = num
                print(f"FB www {slug} title={rec.get('www_title')} fol={rec.get('followers_displayed')} t={blob[:100]!r}")
            except Exception as e:
                rec["www_error"] = str(e)
                print(f"FB www {slug} ERR {e}")
            results["facebook"].append(rec)

        # ---- Instagram ----
        for brand, handle in INSTAGRAM:
            url = f"https://www.instagram.com/{handle}/"
            rec = {"brand": brand, "handle": handle, "url": url, "ok": False}
            try:
                resp = page.goto(url, wait_until="domcontentloaded")
                time.sleep(3.5)
                for sel in [
                    "button:has-text('Decline optional cookies')",
                    "button:has-text('Allow all cookies')",
                    "button:has-text('Not now')",
                    "[aria-label='Close']",
                ]:
                    try:
                        page.locator(sel).first.click(timeout=700)
                    except Exception:
                        pass
                time.sleep(1)
                html = page.content()
                (OUT / f"ig-{handle.replace('.','_')}.html").write_text(html)
                rec["title"] = page.title()
                rec["status"] = resp.status if resp else None
                rec["final_url"] = page.url
                rec["text"] = page.inner_text("body")[:3500]
                rec["visible"] = extract_visible(html, 50)
                blob = rec["text"]
                login = "login" in page.url or "Log in" in blob[:400] or "Log into Instagram" in blob
                rec["login_wall"] = login
                # followers
                m = re.search(r"([\d.,]+)\s*(K|M|พัน|ล้าน|k|m)?\s*(followers|ผู้ติดตาม)", blob, re.I)
                if m:
                    disp, num = parse_count(m.group(0))
                    rec["followers_displayed"] = disp
                    rec["followers"] = num
                m = re.search(r"([\d.,]+)\s*(posts|โพสต์)", blob, re.I)
                if m:
                    rec["posts_displayed"] = m.group(0)
                rec["ok"] = not login or rec.get("followers") is not None
                # og description often has "X Followers, Y Following, Z Posts"
                og = re.search(r'property="og:description" content="([^"]+)"', html)
                if og:
                    rec["og_description"] = unescape(og.group(1))
                    m = re.search(r"([\d.,]+[KkMm]?)\s*Followers", rec["og_description"], re.I)
                    if m and not rec.get("followers"):
                        disp, num = parse_count(m.group(1) + " " + "Followers")
                        rec["followers_displayed"] = m.group(1)
                        rec["followers"] = num
                print(f"IG @{handle} login={login} fol={rec.get('followers_displayed')} og={rec.get('og_description','')[:80]} title={rec.get('title')}")
            except Exception as e:
                rec["error"] = str(e)
                results["errors"].append({"platform": "instagram", "handle": handle, "error": str(e)})
                print(f"IG @{handle} ERR {e}")
            results["instagram"].append(rec)

        browser.close()

    path = OUT / "profiles.json"
    path.write_text(json.dumps(results, ensure_ascii=False, indent=2))
    print("WROTE", path, "bytes", path.stat().st_size)


if __name__ == "__main__":
    main()
