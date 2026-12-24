"""Find free-license photos for every card.
Stage "cand": for each key, take up to 3 candidates from Wikimedia Commons (fallback Openverse),
save as img/cand/<key>_<n>.jpg and write contact sheets to img/sheets/<day>.jpg plus img/cand/meta.json.
Stage "pick": read tools/picks.json {key: n or "file:<commons title>"} and write img/<key>.jpg + img/credits.json.
"""
import json, os, sys, io, time, re, urllib.parse, urllib.request
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(__file__))
from queries import Q

UA = {"User-Agent": "MiYodeaBeta/1.0 (github.com/productmanage45-jpg/jewish-spark)"}
ROOT = os.path.join(os.path.dirname(__file__), "..")
CAND = os.path.join(ROOT, "img", "cand"); SHEETS = os.path.join(ROOT, "img", "sheets")
OK_LIC = re.compile(r"^(cc0|public domain|pd|cc by|cc-by|cc by-sa|cc-by-sa|no restrictions|attribution)", re.I)

def get(url, binary=False, tries=3):
    for t in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                d = r.read(); return d if binary else json.loads(d)
        except Exception as e:
            err = e; time.sleep(5 + 10 * t if "429" in str(e) else 1 + t)
    raise err

def strip(h): return re.sub("<[^>]+>", "", h or "").strip()

def commons(q, n=12):
    u = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6"
         f"&gsrlimit={n}&gsrsearch={urllib.parse.quote(q + ' filetype:bitmap')}"
         "&prop=imageinfo&iiprop=url|size|extmetadata|mime&iiurlwidth=500")
    pages = (get(u).get("query") or {}).get("pages") or {}
    out = []
    for p in sorted(pages.values(), key=lambda p: p.get("index", 99)):
        ii = (p.get("imageinfo") or [{}])[0]; md = ii.get("extmetadata") or {}
        lic = strip((md.get("LicenseShortName") or {}).get("value"))
        if not OK_LIC.match(lic or ""): continue
        w, h = ii.get("width", 0), ii.get("height", 0)
        if w < 500 or h < 350 or not (0.6 < w / max(h, 1) < 2.0): continue
        if ii.get("mime") not in ("image/jpeg", "image/png", "image/webp"): continue
        out.append({"src": ii.get("thumburl") or ii.get("url"), "page": ii.get("descriptionurl"),
                    "title": p.get("title"), "license": lic,
                    "author": strip((md.get("Artist") or {}).get("value"))[:120], "via": "Wikimedia Commons"})
    return out

def pixabay(q):
    k = os.environ.get("PIXABAY_KEY")
    if not k: return []
    u = f"https://pixabay.com/api/?key={k}&q={urllib.parse.quote(q)}&image_type=photo&safesearch=true&per_page=12&orientation=horizontal"
    return [{"src": h["webformatURL"], "page": h["pageURL"], "title": h.get("tags", ""), "license": "Pixabay License",
             "author": h.get("user", ""), "via": "Pixabay"} for h in get(u).get("hits", [])]

def openverse(q):
    u = f"https://api.openverse.org/v1/images/?q={urllib.parse.quote(q)}&license_type=commercial&page_size=10&mature=false"
    out = []
    for r in get(u).get("results", []):
        w, h = r.get("width") or 0, r.get("height") or 0
        if w and h and not (0.6 < w / h < 2.0): continue
        out.append({"src": r.get("thumbnail") or r.get("url"), "page": r.get("foreign_landing_url"), "title": r.get("title"),
                    "license": f"CC {r.get('license','').upper()} {r.get('license_version','')}".strip(),
                    "author": (r.get("creator") or "")[:120], "via": "Openverse"})
    return out

def square(data, size):
    im = Image.open(io.BytesIO(data)).convert("RGB"); w, h = im.size; s = min(w, h)
    im = im.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s)).resize((size, size), Image.LANCZOS)
    return im

def stage_cand(only=None):
    os.makedirs(CAND, exist_ok=True); os.makedirs(SHEETS, exist_ok=True)
    mp = os.path.join(CAND, "meta.json"); meta = json.load(open(mp)) if os.path.exists(mp) else {}
    for key, q in Q.items():
        if only and not key.startswith(only): continue
        if key in meta and meta[key].get("q") == q and meta[key]["c"]: continue
        cands = []
        try: cands = pixabay(q)
        except Exception as e: print("pixabay fail", key, e)
        try: cands += commons(q) if len(cands) < 3 else []
        except Exception as e: print("commons fail", key, e)
        if len(cands) < 3:
            try: cands += openverse(q)
            except Exception as e: print("openverse fail", key, e)
        kept = []
        for c in cands:
            if len(kept) == 3: break
            try:
                square(get(c["src"], True), 360).save(os.path.join(CAND, f"{key}_{len(kept)}.jpg"), quality=82); kept.append(c)
            except Exception as e: print("img fail", key, e)
            time.sleep(0.3)
        meta[key] = {"q": q, "c": kept}; print(key, len(kept), flush=True); time.sleep(0.5)
        json.dump(meta, open(mp, "w"), indent=1, ensure_ascii=False)
    sheets(meta)

def sheets(meta):
    days = sorted({k.split("_")[0] for k in Q})
    try: font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 15)
    except Exception: font = ImageFont.load_default()
    for d in days:
        keys = [k for k in Q if k.startswith(d + "_")]
        T = 150; W = 3 * T + 230; sheet = Image.new("RGB", (W, len(keys) * (T + 6)), "white"); dr = ImageDraw.Draw(sheet)
        for r, k in enumerate(keys):
            y = r * (T + 6); dr.text((6, y + 8), k, fill="black", font=font); dr.text((6, y + 30), Q[k][:26], fill="#555", font=font)
            for n in range(3):
                f = os.path.join(CAND, f"{k}_{n}.jpg")
                if os.path.exists(f): sheet.paste(Image.open(f).resize((T, T)), (230 + n * T, y))
                dr.text((234 + n * T, y + 4), str(n), fill="yellow", font=font)
        sheet.save(os.path.join(SHEETS, f"{d}.jpg"), quality=70)

def stage_pick():
    meta = json.load(open(os.path.join(CAND, "meta.json"))); picks = json.load(open(os.path.join(os.path.dirname(__file__), "picks.json")))
    out = os.path.join(ROOT, "img"); cp = os.path.join(out, "credits.json")
    credits = {k: v for k, v in (json.load(open(cp)) if os.path.exists(cp) else {}).items() if v.get("via") == "RebbeDrive"}
    for key, v in picks.items():
        if isinstance(v, str) and v.startswith("file:"):
            c = commons(f'"{v[5:]}"', 3)
            c = [x for x in c if x["title"].replace("File:", "") == v[5:]] or c
            if not c: print("no file", key, v); continue
            c = c[0]
        elif isinstance(v, str) and ":" in v:
            k2, n = v.split(":"); c = meta[k2]["c"][int(n)]
        else:
            c = meta[key]["c"][int(v)]
        try:
            square(get(c["src"], True), 480).save(os.path.join(out, f"{key}.jpg"), quality=80)
            credits[key] = {k: c[k] for k in ("title", "author", "license", "page", "via")}
        except Exception as e: print("pick fail", key, e)
        time.sleep(0.3)
    json.dump(credits, open(os.path.join(out, "credits.json"), "w"), indent=1, ensure_ascii=False)

if __name__ == "__main__":
    {"cand": lambda: stage_cand(sys.argv[2] if len(sys.argv) > 2 else None), "pick": stage_pick, "sheets": lambda: sheets(json.load(open(os.path.join(CAND, "meta.json"))))}[sys.argv[1]]()
