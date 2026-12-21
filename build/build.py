#!/usr/bin/env python3
"""Rebuild the static dashboard.

index.html uses project-relative assets so GitHub Pages can serve the repo at
/malee-social-ideas/. dashboard-offline.html inlines CSS, data and SheetJS so
it still opens from a file with the network off. competitors.html is the
compact live competitor feed; competitors-offline.html is the inlined copy.
"""
import base64
import json
import pathlib
from datetime import datetime, timedelta, timezone

ROOT = pathlib.Path(__file__).resolve().parent.parent


def js(value):
    return json.dumps(value, ensure_ascii=False)


def main():
    page = (ROOT / "src/page.html").read_text(encoding="utf-8")
    css = (ROOT / "src/style.css").read_text(encoding="utf-8")
    data = (ROOT / "src/data.js").read_text(encoding="utf-8")
    gen = (ROOT / "src/gen.js").read_text(encoding="utf-8")
    archive = (ROOT / "src/archive.js").read_text(encoding="utf-8")
    app = (ROOT / "src/app.js").read_text(encoding="utf-8")
    raw_comp = (ROOT / "data" / "competitors.json").read_text(encoding="utf-8")
    json.loads(raw_comp)  # validate
    comp_data = "window.SI_COMP_SOCIAL = " + raw_comp.rstrip() + ";\n"
    (ROOT / "src" / "comp-data.js").write_text(comp_data, encoding="utf-8")
    raw_insights = (ROOT / "data" / "top_post_insights.json").read_text(encoding="utf-8")
    json.loads(raw_insights)  # validate
    insights_js = "window.SI_TOP_INSIGHTS = " + raw_insights.rstrip() + ";\n"
    (ROOT / "src" / "top-insights.js").write_text(insights_js, encoding="utf-8")
    comp = (ROOT / "src/comp.js").read_text(encoding="utf-8")
    tpl = (ROOT / "templates/social_posts_template.csv").read_text(encoding="utf-8")
    example = (ROOT / "data/social_posts_EXAMPLE.csv").read_text(encoding="utf-8")
    xlsx = (ROOT / "templates/social_posts_template.xlsx").read_bytes()
    sheet = (ROOT / "vendor/xlsx.full.min.js").read_text(encoding="utf-8")
    ict = datetime.now(timezone(timedelta(hours=7)))
    _c = datetime.fromisoformat(json.loads(raw_comp)["collected_at"])
    comp_when = f"{_c.day} {_c.strftime('%b %Y')}"
    stamp = (
        "Built " + ict.strftime("%Y-%m-%d %H:%M") + " ICT"
        " · social plan checked 21 Dec 2026 ICT"
        " · competitor social sample collected " + comp_when + " ICT"
        " · business radar remains the 8 Nov 2026 snapshot"
        " · draft mockup, this page does not post"
        " · charts: local SVG"
        " · Excel reader: SheetJS Community Edition 0.20.3 (Apache-2.0), vendor/xlsx.full.min.js"
        " · saved ideas stay in this browser"
    )

    def fill(html, trends_href, comp_href, home_href):
        html = html.replace("/*__TEMPLATE_CSV__*/", js(tpl))
        html = html.replace("/*__TEMPLATE_XLSX_B64__*/", js(base64.b64encode(xlsx).decode("ascii")))
        html = html.replace("/*__EXAMPLE_CSV__*/", js(example))
        html = html.replace("/*__BUILD__*/", js(stamp))
        html = html.replace("/*__TRENDS_HREF__*/", trends_href)
        html = html.replace("/*__COMP_HREF__*/", comp_href)
        html = html.replace("/*__HOME__*/", home_href)
        return html

    pages = fill(page, "business-trends.html", "competitors.html", "index.html")
    pages = pages.replace(
        "<style>/*__CSS__*/</style>",
        '<link rel="stylesheet" href="src/style.css">',
    )
    pages = pages.replace(
        "<!--__SHEETJS__-->",
        "<!-- SheetJS CE 0.20.3 loads from vendor/xlsx.full.min.js only if an Excel file is uploaded. -->",
    )
    pages = pages.replace(
        "<!--__SCRIPTS__-->",
        "\n".join([
            '<script src="src/data.js"></script>',
            '<script src="src/gen.js"></script>',
            '<script src="src/archive.js"></script>',
            '<script src="src/app.js"></script>',
            '<script src="src/comp-data.js"></script>',
            '<script src="src/top-insights.js"></script>',
            '<script src="src/comp.js"></script>',
        ]),
    )

    offline = fill(page, "business-trends-offline.html", "competitors-offline.html", "dashboard-offline.html")
    offline = offline.replace("/*__CSS__*/", css)
    offline = offline.replace("<!--__SHEETJS__-->", "<script>\n" + sheet + "\n</script>")
    offline = offline.replace(
        "<!--__SCRIPTS__-->",
        "\n".join([
            "<script>\n" + data + "\n</script>",
            "<script>\n" + gen + "\n</script>",
            "<script>\n" + archive + "\n</script>",
            "<script>\n" + app + "\n</script>",
            "<script>\n" + comp_data + "\n</script>",
            "<script>\n" + insights_js + "\n</script>",
            "<script>\n" + comp + "\n</script>",
        ]),
    )
    for name, html in (("index.html", pages), ("dashboard-offline.html", offline)):
        if "/*__" in html or "__SCRIPTS__" in html or "__SHEETJS__" in html:
            raise SystemExit("unreplaced placeholder in " + name)
        if "</script><script" in html.lower() and html.lower().count("<script") < 2:
            raise SystemExit("script tags look truncated in " + name)
    (ROOT / "index.html").write_text(pages, encoding="utf-8")
    (ROOT / "dashboard-offline.html").write_text(offline, encoding="utf-8")
    write_trends()
    write_competitors(comp_data, insights_js, comp)
    print("index.html %d bytes" % len(pages.encode("utf-8")))
    print("dashboard-offline.html %d bytes" % len(offline.encode("utf-8")))


def write_competitors(comp_data, insights_js, comp):
    page = (ROOT / "src" / "comp-page.html").read_text(encoding="utf-8")
    css = (ROOT / "src" / "style.css").read_text(encoding="utf-8")
    stand = (ROOT / "src" / "comp-stand.css").read_text(encoding="utf-8")
    online = page.replace(
        "<!--__COMP_HEAD__-->",
        '<link rel="stylesheet" href="src/style.css">\n<link rel="stylesheet" href="src/comp-stand.css">',
    )
    online = online.replace("/*__HOME__*/", "index.html")
    online = online.replace("/*__COMP_HREF__*/", "competitors.html")
    online = online.replace(
        "<!--__COMP_SCRIPTS__-->",
        '\n'.join([
            '<script src="src/comp-data.js"></script>',
            '<script src="src/top-insights.js"></script>',
            '<script src="src/comp.js"></script>',
        ]),
    )
    offline = page.replace("<!--__COMP_HEAD__-->", "<style>\n" + css + "\n" + stand + "\n</style>")
    offline = offline.replace("/*__HOME__*/", "dashboard-offline.html")
    offline = offline.replace("/*__COMP_HREF__*/", "competitors-offline.html")
    offline = offline.replace(
        "<!--__COMP_SCRIPTS__-->",
        "<script>\n" + comp_data + "\n</script>\n<script>\n" + insights_js + "\n</script>\n<script>\n" + comp + "\n</script>",
    )
    for name, html in (("competitors.html", online), ("competitors-offline.html", offline)):
        if "/*__" in html or "__COMP_" in html:
            raise SystemExit("unreplaced competitor placeholder in " + name)
        (ROOT / name).write_text(html, encoding="utf-8")
        print(name, len(html.encode("utf-8")), "bytes")


def write_trends():
    raw = json.loads((ROOT / "business" / "trends.json").read_text(encoding="utf-8"))
    data_js = "window.BIZ_RAW = " + json.dumps(raw, ensure_ascii=False, indent=2) + ";\n"
    (ROOT / "src" / "biz-data.js").write_text(data_js, encoding="utf-8")
    page = (ROOT / "src" / "biz-page.html").read_text(encoding="utf-8")
    css = (ROOT / "src" / "style.css").read_text(encoding="utf-8")
    biz_css = (ROOT / "src" / "biz.css").read_text(encoding="utf-8")
    meta = (ROOT / "src" / "biz-meta.js").read_text(encoding="utf-8")
    app = (ROOT / "src" / "biz.js").read_text(encoding="utf-8")
    online = page.replace(
        "<!--__BIZ_HEAD__-->",
        '<link rel="stylesheet" href="src/style.css">\n<link rel="stylesheet" href="src/biz.css">',
    )
    online = online.replace("/*__HOME__*/", "index.html")
    online = online.replace(
        "<!--__BIZ_SCRIPTS__-->",
        "\n".join([
            '<script src="src/biz-data.js"></script>',
            '<script src="src/biz-meta.js"></script>',
            '<script src="src/biz.js"></script>',
        ]),
    )
    offline = page.replace("<!--__BIZ_HEAD__-->", "<style>\n" + css + "\n" + biz_css + "\n</style>")
    offline = offline.replace("/*__HOME__*/", "dashboard-offline.html")
    offline = offline.replace(
        "<!--__BIZ_SCRIPTS__-->",
        "<script>\n" + data_js + "\n</script>\n<script>\n" + meta + "\n</script>\n<script>\n" + app + "\n</script>",
    )
    for name, html in (("business-trends.html", online), ("business-trends-offline.html", offline)):
        if "/*__" in html or "__BIZ_" in html:
            raise SystemExit("unreplaced trends placeholder in " + name)
        (ROOT / name).write_text(html, encoding="utf-8")
        print(name, len(html.encode("utf-8")), "bytes")


if __name__ == "__main__":
    main()
