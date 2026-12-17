#!/usr/bin/env python3
"""
Genera los recursos estáticos del proyecto a partir de PokéAPI y de los sprites oficiales.

Salidas:
  data/pokemon-data.js      -> datos de los 151 Pokémon (respaldo offline / carga instantánea)
  data/particle-clouds.js   -> nubes de partículas precalculadas para las miniaturas
  css/fonts.css             -> fuentes incrustadas en base64 (funciona abriendo index.html con file://)
  vendor/three.min.js       -> Three.js r149 (build UMD)

Uso:
  python3 tools/build_assets.py
"""
import base64
import colorsys
import concurrent.futures
import json
import os
import random
import re
import shutil
import time
import urllib.request

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "tools", ".cache")
ART_DIR = os.path.join(CACHE, "art")
os.makedirs(ART_DIR, exist_ok=True)
os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
os.makedirs(os.path.join(ROOT, "css"), exist_ok=True)
os.makedirs(os.path.join(ROOT, "vendor"), exist_ok=True)
os.makedirs(os.path.join(ROOT, "assets", "fonts"), exist_ok=True)

UA = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"
}
BASE = "https://pokeapi.co/api/v2"
RAW_SPRITES = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon"
THUMB_POINTS = 800


def http_get(url, timeout=30, retries=4):
    last = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except Exception as exc:  # noqa: BLE001
            last = exc
            time.sleep(0.8 * (attempt + 1))
    raise last


def clean_text(text):
    text = text.replace("\u00ad", "").replace("\u000c", " ").replace("\n", " ").replace("\r", " ")
    text = re.sub(r"\s+", " ", text).strip()
    # Separador de millares en español (PokéAPI hereda "1,400 m" de algunos juegos)
    return re.sub(r"(^|[^\d,.])([1-9]\d{0,2}),(\d{3})(?!\d)", r"\1\2.\3", text)


def fetch_species_entry(pokemon_id):
    p = json.loads(http_get(f"{BASE}/pokemon/{pokemon_id}"))
    s = json.loads(http_get(f"{BASE}/pokemon-species/{pokemon_id}"))
    names = {n["language"]["name"]: n["name"] for n in s["names"]}
    genera = {g["language"]["name"]: g["genus"] for g in s["genera"]}
    flavors = []
    for f in s["flavor_text_entries"]:
        if f["language"]["name"] in ("es", "es-419"):
            t = clean_text(f["flavor_text"])
            if t and t not in [x[0] for x in flavors]:
                flavors.append((t, f["version"]["name"]))
    desc, version = flavors[-1] if flavors else ("", "")
    order = ["hp", "attack", "defense", "special-attack", "special-defense", "speed"]
    stats_map = {st["stat"]["name"]: st["base_stat"] for st in p["stats"]}
    return {
        "id": pokemon_id,
        "name": names.get("es") or names.get("es-419") or names.get("en") or p["name"].capitalize(),
        "en": p["name"],
        "genus": genera.get("es") or genera.get("es-419") or genera.get("en") or "Pokémon",
        "desc": desc,
        "ver": version,
        "types": [t["type"]["name"] for t in sorted(p["types"], key=lambda t: t["slot"])],
        "stats": [stats_map[k] for k in order],
        "height": p["height"],
        "weight": p["weight"],
        "habitat": (s.get("habitat") or {}).get("name") or "unknown",
        "color": (s.get("color") or {}).get("name") or "gray",
        "cry": (p.get("cries") or {}).get("latest") or "",
        "art": f"{RAW_SPRITES}/other/official-artwork/{pokemon_id}.png",
        "artShiny": f"{RAW_SPRITES}/other/official-artwork/shiny/{pokemon_id}.png",
        "sprite": f"{RAW_SPRITES}/{pokemon_id}.png",
    }


def fetch_art(pokemon_id):
    path = os.path.join(ART_DIR, f"{pokemon_id}.png")
    if os.path.exists(path) and os.path.getsize(path) > 2000:
        return path
    data = http_get(f"{RAW_SPRITES}/other/official-artwork/{pokemon_id}.png")
    with open(path, "wb") as fh:
        fh.write(data)
    return path


def build_cloud(path, n=THUMB_POINTS, seed=1, size=224):
    """Convierte el alpha y el color de un sprite en una nube de puntos normalizada [-1, 1]."""
    rnd = random.Random(seed * 7919 + 13)
    im = Image.open(path).convert("RGBA")
    im.thumbnail((size, size), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.paste(im, ((size - im.width) // 2, (size - im.height) // 2))
    px = canvas.load()
    opaque, edge = [], []
    dirs = [(-1, 0), (1, 0), (0, -1), (0, 1), (-1, -1), (1, -1), (-1, 1), (1, 1)]
    for y in range(size):
        for x in range(size):
            r, g, b, a = px[x, y]
            if a >= 72:
                point = (x + 0.5, y + 0.5, r, g, b, a)
                opaque.append(point)
                if any(
                    not (0 <= x + dx < size and 0 <= y + dy < size) or px[x + dx, y + dy][3] < 100
                    for dx, dy in dirs
                ):
                    edge.append(point)
    if not opaque:
        raise RuntimeError(f"El sprite {path} no tiene píxeles opacos")
    xs = [p[0] for p in opaque]
    ys = [p[1] for p in opaque]
    minx, maxx, miny, maxy = min(xs), max(xs), min(ys), max(ys)
    cx, cy = (minx + maxx) / 2, (miny + maxy) / 2
    norm = 1.82 / max(maxx - minx + 1, maxy - miny + 1)
    points = []
    for _ in range(n):
        src = edge if (edge and rnd.random() < 0.26) else opaque
        x, y, r, g, b, _a = rnd.choice(src)
        jx = x + rnd.uniform(-0.45, 0.45)
        jy = y + rnd.uniform(-0.45, 0.45)
        nx = max(-0.985, min(0.985, (jx - cx) * norm))
        ny = max(-0.985, min(0.985, -(jy - cy) * norm))
        h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        s = min(1.0, s * 1.10 + 0.02)
        v = min(1.0, v)
        if v > 0.9 and s < 0.2:
            v *= 0.9
        rr, gg, bb = colorsys.hsv_to_rgb(h, s, v)
        points.append(
            (
                round((nx + 1) / 2 * 255),
                round((ny + 1) / 2 * 255),
                round(rr * 255),
                round(gg * 255),
                round(bb * 255),
            )
        )
    return points


def main():
    print("→ Descargando datos de los 151 Pokémon desde PokéAPI…")
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        entries = list(pool.map(fetch_species_entry, range(1, 152)))
    entries.sort(key=lambda e: e["id"])
    with open(os.path.join(ROOT, "data", "pokemon-data.js"), "w", encoding="utf-8") as fh:
        fh.write("/* Instantánea de PokéAPI (151 Pokémon de Kanto, textos en español).\n")
        fh.write("   La web vuelve a consultar PokéAPI en vivo al seleccionar cada especie. */\n")
        fh.write("window.POKEMON_DATA = ")
        json.dump(entries, fh, ensure_ascii=False, separators=(",", ":"))
        fh.write(";\n")
    print(f"   data/pokemon-data.js ({os.path.getsize(os.path.join(ROOT, 'data', 'pokemon-data.js')) / 1024:.0f} KB)")

    print("→ Descargando ilustraciones oficiales y calculando nubes de partículas…")
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool:
        list(pool.map(fetch_art, range(1, 152)))
    raw = bytearray()
    for i in range(1, 152):
        pts = build_cloud(os.path.join(ART_DIR, f"{i}.png"), n=THUMB_POINTS, seed=i)
        for p in pts:
            raw.extend(p)
    b64 = base64.b64encode(bytes(raw)).decode("ascii")
    clouds_path = os.path.join(ROOT, "data", "particle-clouds.js")
    with open(clouds_path, "w", encoding="utf-8") as fh:
        fh.write("/* Nubes de partículas precalculadas a partir de las ilustraciones oficiales de PokéAPI.\n")
        fh.write(f"   {THUMB_POINTS} puntos por especie, 5 bytes por punto: x8, y8, r, g, b. */\n")
        fh.write(f"window.POKE_CLOUD_META = {{ n: {THUMB_POINTS}, count: 151, bytesPerPoint: 5 }};\n")
        fh.write('window.POKE_CLOUDS_B64 = "' + b64 + '";\n')
    print(f"   data/particle-clouds.js ({os.path.getsize(clouds_path) / 1024:.0f} KB)")

    print("→ Incrustando fuentes y Three.js…")
    font_specs = [
        ("Instrument Sans", "normal", "400 700", "InstrumentSans-latin.woff2"),
        ("Doto", "normal", "100 900", "Doto-latin.woff2"),
        ("DM Mono", "normal", "400", "DMMono-400-latin.woff2"),
        ("DM Mono", "normal", "500", "DMMono-500-latin.woff2"),
    ]
    cache_fonts = os.path.join(CACHE, "fonts")
    final_fonts = os.path.join(ROOT, "assets", "fonts")
    lines = ["/* Fuentes incrustadas en base64 para que funcionen abriendo index.html con file:// */\n"]
    for family, style, weight, filename in font_specs:
        src = os.path.join(cache_fonts, filename)
        if not os.path.exists(src):
            src = os.path.join(final_fonts, filename)
        with open(src, "rb") as fh:
            data = base64.b64encode(fh.read()).decode("ascii")
        shutil.copyfile(src, os.path.join(final_fonts, filename))
        lines.append(
            "@font-face{font-family:'%s';font-style:%s;font-weight:%s;font-display:swap;"
            "src:url(data:font/woff2;base64,%s) format('woff2');}\n" % (family, style, weight, data)
        )
    with open(os.path.join(ROOT, "css", "fonts.css"), "w", encoding="ascii") as fh:
        fh.writelines(lines)

    three = os.path.join(CACHE, "three-0.149.0.min.js")
    if not os.path.exists(three):
        with open(three, "wb") as fh:
            fh.write(http_get("https://unpkg.com/three@0.149.0/build/three.min.js"))
    shutil.copyfile(three, os.path.join(ROOT, "vendor", "three.min.js"))
    print("✓ Recursos generados correctamente.")


if __name__ == "__main__":
    main()
