#!/usr/bin/env python3
"""Recompute which posts sit in the Top posts row and list any that still need analysis.

Does not overwrite why / learning / recommendation text a person already wrote.
Live median multiples are computed in the page from the current Date filter.
"""
from __future__ import annotations

import json
import re
import statistics
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "competitors.json"
INSIGHTS = ROOT / "data" / "top_post_insights.json"
SEVEN_START = json.loads(DATA.read_text(encoding="utf-8")).get("seven_start", "2026-11-24")  # inclusive, matches the page


def post_id(p: dict) -> str:
    url = p.get("url") or ""
    if p.get("platform") == "tiktok":
        m = re.search(r"/video/(\d+)", url)
        if m:
            return "tt-" + m.group(1)
    if p.get("platform") == "x":
        m = re.search(r"/status/(\d+)", url)
        if m:
            return "x-" + m.group(1)
    img = ((p.get("image") or {}) or {}).get("file") or ""
    if img:
        stem = Path(img).name
        stem = re.sub(r"\.(webp|jpg|jpeg|png)$", "", stem, flags=re.I)
        return stem
    cap = (p.get("caption") or "")[:40]
    return "|".join([str(p.get("brand") or ""), str(p.get("platform") or ""), str(p.get("date") or ""), cap])


def score(p: dict) -> float:
    return (
        (p.get("views") or 0) * 0.01
        + (p.get("likes") or 0)
        + (p.get("reactions") or 0)
        + (p.get("comments") or 0) * 2
        + (p.get("shares") or 0)
    )


def in_range(p: dict, rng: str) -> bool:
    if rng == "all":
        return True
    if not p.get("date"):
        return False
    if rng == "30":
        return bool(p.get("in_window"))
    if rng == "7":
        return p["date"] >= SEVEN_START
    return bool(p.get("in_window"))


def top_n(posts: list, n: int = 8) -> list:
    return sorted(
        [p for p in posts if score(p) > 0],
        key=score,
        reverse=True,
    )[:n]


def load_insights() -> dict:
    if not INSIGHTS.exists():
        return {"_readme": "Qualitative analysis keyed by post id. See collect/write_top_insights.py."}
    data = json.loads(INSIGHTS.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise SystemExit("top_post_insights.json must be an object keyed by post id")
    return data


def main() -> int:
    bundle = json.loads(DATA.read_text(encoding="utf-8"))
    posts = bundle.get("posts") or []
    insights = load_insights()
    ranges = [("7", "Last 7 days"), ("30", "Last 30 days"), ("all", "All collected")]
    missing = []
    print("Top posts by date filter (score > 0, cap 8)")
    for key, label in ranges:
        subset = [p for p in posts if in_range(p, key)]
        toppers = top_n(subset)
        print(f"\n=== {label}  n_posts={len(subset)}  n_top={len(toppers)} ===")
        for i, p in enumerate(toppers, 1):
            pid = post_id(p)
            has = pid in insights and isinstance(insights.get(pid), dict) and insights[pid].get("why")
            mark = "OK" if has else "NEED ANALYSIS"
            if not has:
                missing.append((key, pid, p))
            print(
                f"  {i}. {mark:14} {pid}  {p.get('date')}  {p.get('brand')}  {p.get('platform')}"
                f"  views={p.get('views')} likes={p.get('likes')} reac={p.get('reactions')}"
            )
    # keep existing qualitative text; only ensure file is valid JSON
    if "_readme" not in insights:
        insights = {
            "_readme": "Qualitative analysis keyed by post id. write_top_insights.py does not overwrite why/learning/recommendation.",
            **insights,
        }
        INSIGHTS.write_text(json.dumps(insights, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print("\nAdded _readme to", INSIGHTS)
    else:
        print("\nLeft existing insights untouched in", INSIGHTS)
    if missing:
        # unique ids
        seen = []
        print("\nNew or still-blank top posts that need a human Analysis panel:")
        for key, pid, p in missing:
            if pid in seen:
                continue
            seen.append(pid)
            cap = (p.get("caption") or "")[:160]
            print(f"  - {pid}")
            print(f"      {p.get('date')}  {p.get('brand')}  {p.get('platform')}  {p.get('url')}")
            print(f"      caption: {cap}")
        print("\nAdd why, why_short, learning, recommendation for those ids, then rerun build/build.py.")
        return 1
    print("\nEvery current top-8 post (all three date filters) has an Analysis panel.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
