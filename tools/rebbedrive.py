"""Download candidate photos from RebbeDrive's shared Google Photos albums.
Writes img/rd/<album>_<n>.jpg (thumbnails for review) and img/rd/meta.json {file: full-size url}."""
import json, os, re, sys, urllib.request, io, time
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "img", "rd"); os.makedirs(OUT, exist_ok=True)
ALBUMS = json.load(open(os.path.join(ROOT, "tools", "rd_albums.json")))
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"}
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
meta_p = os.path.join(OUT, "meta.json")
meta = json.load(open(meta_p)) if os.path.exists(meta_p) else {}
LIMIT = int(os.environ.get("RD_LIMIT", "60"))
for name, url in ALBUMS.items():
    if any(k.startswith(name + "_") for k in meta): continue
    try:
        html = get(url).decode("utf8", "ignore")
    except Exception as e:
        print("album fail", name, e); continue
    if "rebbedrive.com" in url:  # Wix gallery page
        urls = re.findall(r'https://static\.wixstatic\.com/media/[0-9a-z_]+~mv2\.(?:jpg|jpeg|png)', html)
        full = lambda u: u
    else:
        urls = re.findall(r'"(https://lh3\.googleusercontent\.com/pw/[A-Za-z0-9_\-]+)"', html)
        full = lambda u: u + "=w1200"
    seen = []
    for u in urls:
        if u not in seen: seen.append(u)
    print(name, len(seen), "photos")
    for n, u in enumerate(seen[:LIMIT]):
        try:
            im = Image.open(io.BytesIO(get(full(u) if "wix" in u else u + "=w400"))).convert("RGB")
            im.thumbnail((400, 400)); im.save(os.path.join(OUT, f"{name}_{n}.jpg"), quality=75)
            meta[f"{name}_{n}"] = full(u)
        except Exception as e: print("img fail", name, n, e)
        time.sleep(0.1)
    json.dump(meta, open(meta_p, "w"), indent=0)
