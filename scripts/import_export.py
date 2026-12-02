"""One-off importer: turns mak-site-export.json (scraped from the old WordPress site)
into content/pages.json + optimised images under public/.

Usage: python3 scripts/import_export.py /path/to/mak-site-export.json
"""
import base64, io, json, os, re, sys
from PIL import Image

SRC = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "public")
data = json.load(open(SRC))

# ---------- images: keep original URL paths (old image URLs keep working) + add .webp ----------
dims = {}
for path, uri in data["imgs"].items():
    raw = base64.b64decode(uri.split(",", 1)[1])
    out = os.path.join(PUB, path.lstrip("/"))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "wb").write(raw)
    try:
        im = Image.open(io.BytesIO(raw))
        dims[path] = im.size
        if path.lower().endswith((".jpg", ".jpeg", ".png")):
            if im.width > 1920:
                im = im.resize((1920, round(im.height * 1920 / im.width)))
            im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
            im.save(re.sub(r"\.(jpe?g|png)$", ".webp", out, flags=re.I), "WEBP", quality=78, method=6)
    except Exception as e:  # gifs etc
        print("skip", path, e)

def webp(src):
    return re.sub(r"\.(jpe?g|png)$", ".webp", src, flags=re.I) if src in dims and not src.endswith(".gif") else src

def img_tag(m):
    src, alt = m.group(1), m.group(2) if m.lastindex and m.lastindex >= 2 else ""
    w, h = dims.get(src, (None, None))
    wh = f' width="{w}" height="{h}"' if w else ""
    return f'<img src="{webp(src)}" alt="{alt or ""}"{wh} loading="lazy" decoding="async">'

STEP_IMG = r'<img src="/wp-content/uploads/2019/06/Mak-Security-Services-1\.jpg"[^>]*>'

def clean(html):
    html = html.strip()
    # 3-step process blocks -> styled cards
    html = re.sub(STEP_IMG + r'\s*<ul><li>(<h3>#\d.*?)</li></ul>', r'<div class="step-card">\1</div>', html)
    html = re.sub(r'((?:<div class="step-card">.*?</div>){2,3})', r'<div class="steps">\1</div>', html)
    # service tiles: <a href><img data-bg><h5>..</h5></a>
    html = re.sub(r'<a href="([^"]*)"><img src="([^"]+)" data-bg="1">\s*<h5>(.*?)</h5></a>',
                  lambda m: f'<a class="tile" href="{m.group(1)}"><img src="{webp(m.group(2))}" alt="" loading="lazy" decoding="async"><span>{m.group(3)}</span></a>', html)
    html = re.sub(r'<img src="([^"]+)" data-bg="1">', lambda m: f'<img class="bg-img" src="{webp(m.group(1))}" alt="" loading="lazy" decoding="async">', html)
    html = re.sub(r'<img src="([^"]+)" alt="([^"]*)">', img_tag, html)
    html = re.sub(r'((?:<a class="tile".*?</a>\s*){2,})', r'<div class="tiles">\1</div>', html)
    html = html.replace('href="#"', 'href="/contact-us/"')
    # unwrap lightbox links to full-size images we don't host
    html = re.sub(r'<a href="/wp-content/[^"]+\.(?:jpe?g|png|gif)">(<img[^>]*>)</a>', r'\1', html)
    # area link rows (e.g. Areas Covered) -> button row
    html = re.sub(r'((?:<a href="/[^"]*/">[A-Z][A-Z &]+</a>){3,})', r'<div class="area-links">\1</div>', html)
    # stray markdown pasted into WordPress (job vacancies)
    html = re.sub(r'<p>#{1}\s+([^<]+)</p>', r'<h3>\1</h3>', html)
    html = re.sub(r'<p>#{2,}\s+([^<]+)</p>', r'<h4>\1</h4>', html)
    html = re.sub(r'((?:<p>-\s+[^<]+</p>)+)', lambda m: '<ul>' + re.sub(r'<p>-\s+([^<]+)</p>', r'<li>\1</li>', m.group(1)) + '</ul>', html)
    # only one H1 per page (the page header) — demote any H1 inside the body
    html = re.sub(r'<(/?)h1>', r'<\1h2>', html)
    # restore spaces lost around inline tags during scraping
    html = re.sub(r'([\w.,:;!?)])<(a|strong|em|b)([ >])', r'\1 <\2\3', html)
    html = re.sub(r'</(a|strong|em|b)>([\w(])', r'</\1> \2', html)
    return html

for big in ["/wp-content/uploads/2019/06/Mak-Security_Services.jpg", "/wp-content/uploads/2019/08/Mak-Security.jpg",
            "/wp-content/uploads/2019/08/Mak_Security_Home.jpg", "/wp-content/uploads/2019/06/Mak_Security_Services.jpg",
            "/wp-content/uploads/2019/06/Mak-Security-Header.jpg", "/wp-content/uploads/2019/06/Mak-Security-Services-1.jpg"]:
    im = Image.open(os.path.join(PUB, big.lstrip("/"))).convert("RGB")
    im.resize((800, round(im.height * 800 / im.width))).save(os.path.join(PUB, re.sub(r"\.jpg$", "-800.webp", big.lstrip("/"))), "WEBP", quality=72, method=6)

pages = {}
for slug, p in data["pages"].items():
    title = re.sub(r"\s*[-–]\s*Mak Security Services\s*$", "", p["t"]).strip()
    h1 = p["h1"] if p["h1"] and p["h1"].lower() != "news" else title
    pages[slug] = {"slug": slug, "metaTitle": p["t"], "description": p["d"], "h1": h1, "html": clean(p["html"])}

# Known news dates (from the live footer)
dates = {
    "news/building-safer-schools-preparing-for-the-new-security-landscape": "2026-06-04",
    "news/uk-national-threat-level-raised-to-severe": "2026-05-08",
    "news/martyns-law-a-new-era-of-public-protection-in-the-uk": "2025-07-30",
}
for k, d in dates.items():
    pages[k]["date"] = d

os.makedirs(os.path.join(ROOT, "content"), exist_ok=True)
json.dump(pages, open(os.path.join(ROOT, "content", "pages.json"), "w"), ensure_ascii=False, indent=1)
print(len(pages), "pages,", len(dims), "images")
