#!/usr/bin/env python3
"""Generate api/song-data.json for per-song OG cards.

oz, Dec 11 2026 ~20:12 CST: a shared slug link unfurled as
generic "trackist player". The Vercel function in api/song.js
serves the app html with per-song og:title / og:description
injected; it needs song metadata + alias resolution without
shipping chiptunes.json parsing into the function, so this
script distills chiptunes.json + js/short-ids.js into one
compact JSON the function can require() (file-traced by
Vercel). Regenerate after chiptunes.json or short-ids change:

    python3 tools/gen-short-ids.py
    python3 tools/gen-song-og-data.py

Message excerpts are sanitized here: emails and urls stripped
(module messages are liner notes, not a contact directory),
whitespace collapsed, truncated. Lowercasing happens in the
function (display typography rule), data stays as authored.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def parse_map(js, name):
    m = re.search(name + r" = \{(.*?)\n\};", js, re.S)
    assert m, name
    return dict(re.findall(r"'([^']+)': '([^']+)'", m.group(1)))


def excerpt(message):
    if not message:
        return None
    text = message.replace("\\n", "\n")
    text = re.sub(r"\S+@\S+", "", text)          # emails out
    text = re.sub(r"https?://\S+|www\.\S+", "", text)
    text = re.sub(r"[#*!_~^]+", " ", text)       # ascii-art noise
    text = re.sub(r"\s+", " ", text).strip(" -/\\")
    if len(text) < 12:
        return None
    if len(text) > 180:
        text = text[:177].rsplit(" ", 1)[0] + "…"
    return text


def main():
    chiptunes = json.loads((ROOT / "chiptunes.json").read_text())
    short_js = (ROOT / "js" / "short-ids.js").read_text()
    short_by_id = parse_map(short_js, "SHORT_BY_ID")
    slug_by_id = parse_map(short_js, "SLUG_BY_ID")

    songs = {}
    for item in chiptunes["items"]:
        songs[item["id"]] = {
            k: item[k] for k in
            ("title", "artist", "format", "channels", "patterns",
             "instruments", "size", "game") if item.get(k) not in (None, "")
        }
        msg = excerpt(item.get("message"))
        if msg:
            songs[item["id"]]["message"] = msg
    # bundled demo.xrns is not in chiptunes.json
    songs["demo-xrns"] = {"title": "I Understand Now",
                          "artist": "Sunjammer", "format": "xrns"}

    aliases = {}
    for semantic, short in short_by_id.items():
        aliases[short] = semantic
        aliases[semantic] = semantic
    for semantic, slug in slug_by_id.items():
        aliases[slug] = semantic
    assert len(songs) == 849, len(songs)
    assert set(short_by_id) == set(songs) == set(slug_by_id)
    assert aliases["AUJwv9Mo"] == aliases["carter-dead-feelings"] == "xm-138"

    out = {"songs": songs, "aliases": aliases, "shortById": short_by_id}
    dest = ROOT / "api" / "song-data.json"
    dest.parent.mkdir(exist_ok=True)
    dest.write_text(json.dumps(out, ensure_ascii=False,
                               separators=(",", ":")) + "\n")
    print(f"wrote {dest} songs={len(songs)} aliases={len(aliases)} "
          f"bytes={dest.stat().st_size}")


if __name__ == "__main__":
    main()
