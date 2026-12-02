#!/usr/bin/env python3
"""Match Drive lyrics to Suno library songs, then build the SQLite database.

Inputs (~/workspace/suno-database/):
  suno-library.json       - 2,881 raw library-list items
  suno-library-full.json  - 2,877 full audio-retrieve records
  drive-lyrics.json       - 252 Drive lyric entries
Outputs:
  suno-matches.json       - per-Drive-lyric match detail
  suno-database.db        - SQLite: suno_songs, drive_lyrics, matches,
                            unmatched_drive, unmatched_suno
"""
import json
import re
import sqlite3
import difflib
from pathlib import Path

BASE = Path.home() / "workspace" / "suno-database"

SECTION_TAGS = re.compile(r"\[(intro|verse|pre-chorus|chorus|post-chorus|bridge|instrumental|solo|drop|breakdown|outro|end|hook|refrain)[^\]]*\]", re.I)


WORD_NUM = {"one": 1, "two": 2, "three": 3, "four": 4, "five": 5,
            "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10,
            "eleven": 11, "twelve": 12, "thirteen": 13, "fourteen": 14,
            "fifteen": 15}


def norm_title(t: str) -> str:
    t = (t or "").lower()
    # strip leading track numbers like "01 ", "track 01", "old-01"
    t = re.sub(r"^(track[ -]?)?\d{1,3}[ .:)\-–—]+", "", t)
    t = re.sub(r"^old[ -]?\d{1,3}[ .:)\-–—]+", "", t)
    # strip trailing date stamps like "(10/16/26, ~2100)"
    t = re.sub(r"\(\d{1,2}/\d{1,2}/\d{2}[^)]*\)\s*$", "", t)
    # alias the ozmos-chronicles entry series: drive "entry eleven"
    # and suno "oc#11" both become "oc11"
    m = re.search(r"\bentry\s+(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen)\b", t)
    if m:
        t = re.sub(r"\bentry\s+(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen)\b",
                   f"oc{WORD_NUM[m.group(1)]}", t)
    t = re.sub(r"\boc\s*#\s*(\d+)\b", r"oc\1", t)
    t = re.sub(r"[^a-z0-9]+", " ", t)
    return re.sub(r"\s+", " ", t).strip()


def norm_lyrics(text: str) -> str:
    t = (text or "").lower()
    t = SECTION_TAGS.sub(" ", t)
    t = re.sub(r"[^a-z0-9'\n ]+", " ", t)
    t = re.sub(r"[ \t]+", " ", t)
    return t.strip()


def extract_lyric_body(drive_text: str) -> str:
    """Pull the sung-lyrics portion out of a Drive lyric file's full text.

    Files are: header metadata, synopsis, tags, notes, then the lyrics,
    usually under a ## Lyrics / ## Lyrical Text heading. Fall back to the
    whole text minus obvious metadata lines.
    """
    text = drive_text or ""
    # find a lyrics heading and take everything after it
    m = re.search(r"^#{1,3}\s*(full lyrical text|lyrics?|lyrical text|the lyrics|song lyrics)\s*$",
                  text, re.I | re.M)
    if m:
        body = text[m.end():]
    else:
        body = text
    # drop markdown headers, metadata bullet lines, and urls
    lines = []
    for line in body.splitlines():
        s = line.strip()
        if not s:
            continue
        if s.startswith("#"):
            continue
        if re.match(r"^[-*]\s+\*\*[^*]+\*\*:", s):
            continue
        if s.startswith("http"):
            continue
        lines.append(s)
    return "\n".join(lines)


def lyric_similarity(a: str, b: str) -> float:
    """Similarity between two normalized lyric bodies.

    Uses difflib on the first 4000 chars (fast enough) plus a line-overlap
    check for short texts. Returns 0..1.
    """
    if not a or not b:
        return 0.0
    a_n, b_n = norm_lyrics(a), norm_lyrics(b)
    if not a_n or not b_n:
        return 0.0
    # quick line overlap: fraction of a's distinctive lines present in b
    a_lines = [l.strip() for l in a_n.splitlines() if len(l.strip()) > 12]
    b_set = set(l.strip() for l in b_n.splitlines())
    line_hit = 0.0
    if a_lines:
        hits = sum(1 for l in a_lines if l in b_set or l in b_n)
        line_hit = hits / len(a_lines)
    # sequence ratio on a capped sample
    ratio = difflib.SequenceMatcher(None, a_n[:4000], b_n[:4000]).ratio()
    return max(line_hit, ratio)


def main():
    full = json.load(open(BASE / "suno-library-full.json"))
    lib = json.load(open(BASE / "suno-library.json"))
    drive = json.load(open(BASE / "drive-lyrics.json"))
    failures = json.load(open(BASE / "suno-retrieve-failures.json")) \
        if (BASE / "suno-retrieve-failures.json").exists() else []

    # index suno songs by normalized title
    by_title = {}
    for rec in full:
        by_title.setdefault(norm_title(rec.get("title", "")), []).append(rec)
    # also index the 4 failed-retrieve clips (library rows only)
    full_ids = {r["id"] for r in full}
    lib_only = [r for r in lib if r["id"] not in full_ids]
    for rec in lib_only:
        by_title.setdefault(norm_title(rec.get("title", "")), []).append(rec)

    # inverted index: normalized lyric line -> suno ids (for title misses)
    line_index = {}
    for rec in full:
        lyrics = (rec.get("metadata") or {}).get("lyrics") or ""
        for line in norm_lyrics(lyrics).splitlines():
            s = line.strip()
            if len(s) > 20:
                line_index.setdefault(s, set()).add(rec["id"])
    suno_by_id = {r["id"]: r for r in full}

    results = []
    for d in drive:
        dtitle = norm_title(d.get("title", ""))
        body = extract_lyric_body(d.get("lyric_text", ""))
        cands = by_title.get(dtitle, [])
        scored = []
        for c in cands:
            clyr = (c.get("metadata") or {}).get("lyrics") or ""
            sim = lyric_similarity(body, clyr) if clyr else 0.0
            scored.append((sim, c))
        scored.sort(key=lambda x: -x[0])

        # lyric-only fallback when no title hit
        lyric_only = []
        if not scored:
            body_lines = [l.strip() for l in norm_lyrics(body).splitlines()
                          if len(l.strip()) > 20]
            hits = {}
            for l in body_lines[:12]:
                for sid in line_index.get(l, set()):
                    hits[sid] = hits.get(sid, 0) + 1
            for sid, count in sorted(hits.items(), key=lambda kv: -kv[1])[:5]:
                rec = suno_by_id[sid]
                clyr = (rec.get("metadata") or {}).get("lyrics") or ""
                sim = lyric_similarity(body, clyr)
                lyric_only.append((sim, rec, count))
            lyric_only.sort(key=lambda x: -x[0])

        entry = {
            "drive_title": d.get("title"),
            "track_number": d.get("track_number"),
            "collection": d.get("collection"),
            "source_file_drive_id": d.get("source_file_drive_id"),
            "source_file_name": d.get("source_file_name"),
            "title_candidates": [
                {"suno_id": c["id"], "suno_title": c.get("title"),
                 "similarity": round(sim, 3),
                 "created_at": c.get("created_at"),
                 "visibility": c.get("visibility"),
                 "type": (c.get("metadata") or {}).get("type")}
                for sim, c in scored
            ],
            "lyric_only_candidates": [
                {"suno_id": c["id"], "suno_title": c.get("title"),
                 "similarity": round(sim, 3), "shared_lines": count,
                 "created_at": c.get("created_at"),
                 "visibility": c.get("visibility"),
                 "type": (c.get("metadata") or {}).get("type")}
                for sim, c, count in lyric_only
            ],
        }
        # classify
        if scored and scored[0][0] >= 0.5:
            entry["verdict"] = "confident"
        elif scored and scored[0][0] >= 0.2:
            entry["verdict"] = "title_match_lyrics_weak"
        elif scored:
            entry["verdict"] = "title_only"
        elif lyric_only and lyric_only[0][0] >= 0.5:
            entry["verdict"] = "lyric_only_confident"
        elif lyric_only:
            entry["verdict"] = "lyric_only_weak"
        else:
            entry["verdict"] = "unmatched"
        results.append(entry)

    json.dump(results, open(BASE / "suno-matches.json", "w"), indent=1)

    # ---- summary ----
    from collections import Counter
    verdicts = Counter(r["verdict"] for r in results)
    print("drive lyrics:", len(results))
    print("verdicts:", dict(verdicts))
    # how many suno songs got at least one confident link
    linked = set()
    for r in results:
        for c in r["title_candidates"] + r["lyric_only_candidates"]:
            if c["similarity"] >= 0.5:
                linked.add(c["suno_id"])
    print("suno songs linked (sim>=0.5):", len(linked), "of", len(full) + len(lib_only))
    print("unmatched drive lyrics:")
    for r in results:
        if r["verdict"] == "unmatched":
            print("  -", r["collection"], r["track_number"], r["drive_title"])
    print("title_only / title_match_lyrics_weak:")
    for r in results:
        if r["verdict"] in ("title_only", "title_match_lyrics_weak"):
            print("  -", r["collection"], r["track_number"], r["drive_title"],
                  "| cands:", len(r["title_candidates"]),
                  "| best sim:", r["title_candidates"][0]["similarity"] if r["title_candidates"] else None)

    # ---- sqlite ----
    db_path = BASE / "suno-database.db"
    if db_path.exists():
        db_path.unlink()
    con = sqlite3.connect(db_path)
    cur = con.cursor()
    cur.execute("""CREATE TABLE suno_songs (
        id TEXT PRIMARY KEY, title TEXT, handle TEXT, visibility TEXT,
        status TEXT, created_at TEXT, song_url TEXT, cover_image_url TEXT,
        type TEXT, model TEXT, style TEXT, negative_style TEXT,
        lyrics TEXT, duration REAL, description TEXT, controls TEXT, liked INTEGER)""")
    cur.execute("""CREATE TABLE drive_lyrics (
        source_file_drive_id TEXT PRIMARY KEY, title TEXT, track_number INTEGER,
        collection TEXT, source_file_name TEXT, folder TEXT, lyric_text TEXT)""")
    cur.execute("""CREATE TABLE matches (
        drive_source_id TEXT, drive_title TEXT, suno_id TEXT, suno_title TEXT,
        method TEXT, similarity REAL, verdict TEXT,
        PRIMARY KEY (drive_source_id, suno_id))""")
    for rec in full:
        md = rec.get("metadata") or {}
        cur.execute(
            "INSERT INTO suno_songs VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (rec["id"], rec.get("title"), rec.get("handle"), rec.get("visibility"),
             rec.get("status"), rec.get("created_at"), rec.get("song_url"),
             rec.get("cover_image_url"), md.get("type"), md.get("model"),
             md.get("style"), md.get("negative_style"), md.get("lyrics"),
             md.get("duration"), md.get("description"),
             json.dumps(md.get("controls")) if md.get("controls") else None,
             1 if rec.get("liked") else 0))
    for rec in lib_only:  # failed-retrieve clips: library row only
        cur.execute(
            "INSERT INTO suno_songs VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (rec["id"], rec.get("title"), None, rec.get("visibility"),
             rec.get("status"), rec.get("created_at"),
             f"https://suno.com/song/{rec['id']}", None, None, None, None,
             None, None, None, None, None, 0))
    for d in drive:
        cur.execute(
            "INSERT INTO drive_lyrics VALUES (?,?,?,?,?,?,?)",
            (d.get("source_file_drive_id"), d.get("title"), d.get("track_number"),
             d.get("collection"), d.get("source_file_name"), d.get("folder"),
             d.get("lyric_text")))
    for r in results:
        for c in r["title_candidates"]:
            cur.execute(
                "INSERT OR IGNORE INTO matches VALUES (?,?,?,?,?,?,?)",
                (r["source_file_drive_id"], r["drive_title"], c["suno_id"],
                 c["suno_title"], "title", c["similarity"], r["verdict"]))
        for c in r["lyric_only_candidates"]:
            cur.execute(
                "INSERT OR IGNORE INTO matches VALUES (?,?,?,?,?,?,?)",
                (r["source_file_drive_id"], r["drive_title"], c["suno_id"],
                 c["suno_title"], "lyrics", c["similarity"], r["verdict"]))
    con.commit()
    print("sqlite rows: suno_songs", cur.execute("SELECT COUNT(*) FROM suno_songs").fetchone()[0],
          "| drive_lyrics", cur.execute("SELECT COUNT(*) FROM drive_lyrics").fetchone()[0],
          "| matches", cur.execute("SELECT COUNT(*) FROM matches").fetchone()[0])
    con.close()
    print("wrote", BASE / "suno-matches.json", "and", db_path)


if __name__ == "__main__":
    main()
