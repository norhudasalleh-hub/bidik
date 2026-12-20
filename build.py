#!/usr/bin/env python3
"""Semak data/pameran.json dan jana index.html serta pameran/<kod>.html.

Guna:  python3 build.py [--url https://nama.github.io/bidik/] [--jana-contoh]
--jana-contoh membuat imej ruang letak (Pillow) jika imej tiada. Hanya untuk data contoh.
Seksyen dikesan daripada kunci "SEKSYEN" dalam config.js (tiada kunci bermakna Seksyen 1).
Seksyen 1 menerima kod BIDIK-001 hingga 073. Seksyen 701 (UMSFlec) menerima BIDIK-074 hingga 077.
Keluar dengan kod 1 jika ada ralat. Amaran tidak menghalang binaan.
"""
import argparse, html, json, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
KAT = ["Flora dan fauna", "Budaya", "Cara hidup", "Kraf", "Makanan", "Motif etnik"]
REC_KEYS = {"id", "kod", "pena", "tajuk", "kat", "cat", "isu", "kredit", "foto"}
OPT_KEYS = {"tiada"}  # nombor foto (3 atau 4) yang tidak dihantar pelajar
FOTO_KEYS = ["kapsyen", "peranti", "iso", "pengatup", "bukaan", "tarikh", "lokasi", "suntingan"]
EMAIL_RE = re.compile(r"[\w.+-]+@[\w-]+\.[\w.]+")
DIGITS_RE = re.compile(r"\d{9,}")  # nombor telefon atau matrik yang terselit

SEKSYEN = {
    "1": {"kod": re.compile(r"^BIDIK-(0[0-6][0-9]|07[0-3])$"), "nama": "",
          "tag": "Pameran foto dalam talian pelajar AK21903 Komunikasi Foto Digital, UMS. Konsep keunikan Sabah."},
    "701": {"kod": re.compile(r"^BIDIK-07[4-7]$"), "nama": " (Seksyen 701)",
            "tag": "Pameran foto dalam talian pelajar AK21903 Komunikasi Foto Digital Seksyen 701 (UMSFlec), UMS. Konsep keunikan Sabah."},
}

TPL = """<!DOCTYPE html>
<html lang="ms">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
{ogimg}<link rel="icon" type="image/png" sizes="32x32" href="{base}img/laman/favicon-32.png">
<link rel="apple-touch-icon" href="{base}img/laman/apple-touch-icon.png">
<link rel="stylesheet" href="{base}style.css">
</head>
<body data-base="{base}" data-kod="{kod}">
<div id="banner"></div>
<div class="topbar"><div class="wrap">
  <span class="meta" data-t="meta1">Pameran dibuka 21 Disember 2026 | Undian 22 Disember 2026 hingga 3 Januari 2027</span>
  <div class="lang" role="group" aria-label="Bahasa / Language" id="lang"></div>
</div></div>
<header class="site">
  <a class="logo" href="{home}"><img src="{base}img/laman/logo.svg" alt="BIDIK Cerita Kita" width="240" height="65"></a>
  <p class="tag" data-t="tag">{tag}</p>
</header>
<nav class="nav" id="nav" aria-label="Menu utama"></nav>
<div id="jalur"></div>
<main class="wrap" id="app" aria-live="polite"><noscript>Laman ini memerlukan JavaScript untuk memaparkan pameran.</noscript></main>
<footer>
  <div class="wrap foot">
    <div class="foot-brand"><img src="{base}img/laman/logo-gelap.svg" alt="BIDIK Cerita Kita" width="190" height="51">
    <p data-t="ft_1">Foto, kapsyen dan catatan ialah hak cipta jurugambar masing-masing. Jangan salin atau guna semula tanpa kebenaran. Pameran dipaparkan di bawah nama pena. Susunan paparan dirawakkan setiap kali laman dibuka.</p>
    <p data-t="ft_2">Laman ini mengira bilangan lawatan tanpa kuki dan tanpa mengumpul data peribadi pelawat.</p></div>
    <div class="foot-links"><h4 data-t="ft_h">Tentang laman ini</h4><div id="flinks"></div><p id="aduan"></p></div>
  </div>
</footer>
<script src="{base}config.js"></script>
<script src="{base}app.js"></script>
</body>
</html>
"""


def seksyen():
    try:
        with open(os.path.join(ROOT, "config.js"), encoding="utf-8") as f:
            m = re.search(r'"SEKSYEN"\s*:\s*"(\w+)"', f.read())
    except OSError:
        m = None
    s = m.group(1) if m else "1"
    if s not in SEKSYEN:
        sys.exit("RALAT   SEKSYEN '%s' dalam config.js tidak dikenali" % s)
    return s


def words(s):
    return len(s.split())


def validate(data, kod_re):
    err, warn = [], []
    if not isinstance(data, dict) or "pameran" not in data:
        return ["Akar JSON mesti ada kunci 'pameran'."], warn
    seen_kod, seen_pena = set(), set()
    for n, e in enumerate(data["pameran"], 1):
        who = e.get("kod", "rekod #%d" % n)
        extra = set(e) - REC_KEYS - OPT_KEYS
        missing = REC_KEYS - set(e)
        if extra:
            err.append("%s: medan tidak dibenarkan %s (nama penuh, matrik dan e-mel tidak boleh masuk JSON)" % (who, sorted(extra)))
        if missing:
            err.append("%s: medan tiada %s" % (who, sorted(missing)))
            continue
        if not kod_re.match(e["kod"]):
            err.append("%s: kod tidak sah untuk seksyen ini" % who)
        if e["id"] != e["kod"].lower():
            err.append("%s: id mesti %s" % (who, e["kod"].lower()))
        if e["kod"] in seen_kod:
            err.append("%s: kod berulang" % who)
        seen_kod.add(e["kod"])
        p = e["pena"].strip().casefold()
        if not p:
            err.append("%s: nama pena kosong" % who)
        if p in seen_pena:
            err.append("%s: nama pena berulang" % who)
        seen_pena.add(p)
        if not e["tajuk"].strip():
            err.append("%s: tajuk kosong" % who)
        if e["kat"] not in KAT:
            err.append("%s: tema tidak sah '%s'" % (who, e["kat"]))
        if not e["cat"].strip():
            err.append("%s: catatan kosong" % who)
        wc = words(e["cat"])
        if not 90 <= wc <= 110:
            warn.append("%s: catatan %d patah perkataan (Brief 90 hingga 110)" % (who, wc))
        tiada = e.get("tiada", [])
        if not isinstance(tiada, list) or any(t not in (3, 4) for t in tiada):
            err.append("%s: 'tiada' mesti senarai yang hanya mengandungi 3 dan atau 4" % who)
            tiada = []
        elif tiada:
            warn.append("%s: foto %s tiada (diisytiharkan)" % (who, tiada))
        if not isinstance(e["foto"], list) or len(e["foto"]) != 4:
            err.append("%s: mesti ada tepat 4 foto" % who)
            continue
        for i, f in enumerate(e["foto"], 1):
            if set(f) != set(FOTO_KEYS):
                err.append("%s foto %d: medan mesti tepat %s" % (who, i, FOTO_KEYS))
                continue
            if not str(f["kapsyen"]).strip() and i not in tiada:
                err.append("%s foto %d: kapsyen kosong" % (who, i))
            if words(str(f["kapsyen"])) > 50:
                warn.append("%s foto %d: kapsyen %d patah perkataan (had 50)" % (who, i, words(str(f["kapsyen"]))))
            for k in ("peranti", "iso", "pengatup", "bukaan", "tarikh", "lokasi"):
                if i <= 2 and not str(f[k]).strip():
                    warn.append("%s foto %d: %s kosong" % (who, i, k))
        blob = json.dumps(e, ensure_ascii=False)
        if EMAIL_RE.search(blob):
            err.append("%s: ada alamat e-mel dalam teks" % who)
        if DIGITS_RE.search(blob):
            err.append("%s: ada urutan 9 digit atau lebih (telefon atau matrik?)" % who)
    return err, warn


def placeholder(path, hue, label, size):
    from PIL import Image, ImageDraw
    import colorsys
    w, h = size
    c1 = colorsys.hls_to_rgb(hue / 360, 0.38, 0.5)
    c2 = colorsys.hls_to_rgb(((hue + 40) % 360) / 360, 0.24, 0.55)
    im = Image.new("RGB", size)
    px = im.load()
    for y in range(h):
        for x in range(w):
            t = (x / w + y / h) / 2
            px[x, y] = tuple(int(255 * (a + (b - a) * t)) for a, b in zip(c1, c2))
    ImageDraw.Draw(im).text((w * 0.04, h * 0.9), label, fill=(255, 255, 255))
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, "JPEG", quality=80)


def ensure_images(data, jana):
    err = []
    for idx, e in enumerate(data["pameran"]):
        for n in range(1, 5):
            for suf, size in (("", (1600, 1067) if n <= 2 else (1131, 1600)), ("-k", (640, 427))):
                if n != 1 and suf:
                    continue
                if n in e.get("tiada", []):
                    continue
                path = os.path.join(ROOT, "img", e["kod"], "%d%s.jpg" % (n, suf))
                if not os.path.exists(path):
                    if jana:
                        placeholder(path, (idx * 57 + n * 11) % 360, "Foto contoh %s/%d" % (e["kod"], n), size)
                    else:
                        err.append("%s: imej tiada %s" % (e["kod"], os.path.relpath(path, ROOT)))
    return err


def page(title, desc, base, kod, home, ogimg, tag):
    return TPL.format(title=html.escape(title), desc=html.escape(desc), base=base, kod=kod, home=home, ogimg=ogimg,
                      tag=html.escape(tag))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--url", default="", help="URL tapak penuh berakhir /, untuk pratonton pautan (og:image)")
    ap.add_argument("--jana-contoh", action="store_true")
    a = ap.parse_args()
    s = seksyen()
    S = SEKSYEN[s]
    with open(os.path.join(ROOT, "data", "pameran.json"), encoding="utf-8") as f:
        data = json.load(f)
    contoh = bool(data.get("contoh"))
    err, warn = validate(data, S["kod"])
    if err:
        for m in err:
            print("RALAT  ", m)
        for m in warn:
            print("AMARAN ", m)
        sys.exit(1)
    err = ensure_images(data, a.jana_contoh and contoh)
    if err:
        for m in err:
            print("RALAT  ", m)
        sys.exit(1)
    os.makedirs(os.path.join(ROOT, "pameran"), exist_ok=True)
    for old in os.listdir(os.path.join(ROOT, "pameran")):
        if old.endswith(".html"):
            os.remove(os.path.join(ROOT, "pameran", old))
    url = a.url if not a.url or a.url.endswith("/") else a.url + "/"
    nama = "BIDIK Cerita Kita" + S["nama"]
    with open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8") as f:
        f.write(page(nama, "Pameran foto dalam talian pelajar Komunikasi UMS. Konsep keunikan Sabah.", "", "", "./", "", S["tag"]))
    for e in data["pameran"]:
        desc = " ".join(e["cat"].split())[:150]
        og = ""
        if url:
            pn = 4 if 4 not in e.get("tiada", []) else (3 if 3 not in e.get("tiada", []) else 1)
            og = '<meta property="og:image" content="%simg/%s/%d.jpg">\n' % (url, e["kod"], pn)
        t = "%s | %s | %s" % (e["tajuk"], e["pena"], nama)
        with open(os.path.join(ROOT, "pameran", e["kod"] + ".html"), "w", encoding="utf-8") as f:
            f.write(page(t, desc, "../", e["kod"], "../", og, S["tag"]))
    for m in warn:
        print("AMARAN ", m)
    print("Siap. Seksyen %s, %d pameran, %d halaman dijana%s." % (
        s, len(data["pameran"]), len(data["pameran"]) + 1, ", data contoh" if contoh else ""))
    if not url:
        print("AMARAN  --url tiada, jadi pratonton WhatsApp (og:image) tidak dijana. Guna --url untuk binaan akhir.")


if __name__ == "__main__":
    main()
