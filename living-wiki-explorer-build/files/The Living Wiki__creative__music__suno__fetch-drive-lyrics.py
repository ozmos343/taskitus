#!/usr/bin/env python3
"""Download all ozmos lyric files from Drive (read-only) and build the inventory.
- 161 ozmos tracks from ozmos-master-index.md: .md files in canonical folder,
  except 8 doc tracks (04, 11, 127, 131, 152, 153, 154, 155) read via Docs API.
- 91 cito-nihil old lyrics (old-01..old-91).
Writes ~/workspace/suno-database/drive-lyrics.json and a download log.
"""
import json, os, re, subprocess, sys, time

CLI = "/opt/hatch/bin/hatch_gws_cli"
CANON = "1tYqmcQnewF2B3I9-B-PLPneBcFfqL3Ed"
CITO = "1z4gh0YBkPSoN2xtU_ABvM-EeAQcO3PsV"
OUTDIR = os.path.expanduser("~/workspace/suno-database")
RAW = os.path.join(OUTDIR, "raw")
os.makedirs(RAW, exist_ok=True)
DOC_TRACKS = {"04", "11", "127", "131", "152", "153", "154", "155"}

def run(cmd, timeout=120):
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    return r

def drive_get(file_id, out_path):
    """Download a Drive file's media bytes to out_path. Returns True on success."""
    if os.path.exists(out_path) and os.path.getsize(out_path) > 0:
        return True
    r = run([CLI, "drive", "files", "get", "--params",
             json.dumps({"fileId": file_id, "alt": "media"}),
             "--output", out_path])
    if r.returncode != 0 or not (os.path.exists(out_path) and os.path.getsize(out_path) > 0):
        print(f"  FAIL drive_get {file_id}: rc={r.returncode} {r.stderr[:300]}", flush=True)
        return False
    return True

def doc_text(doc_id):
    """Fetch a Google Doc and extract plain text from its body textRuns."""
    out = os.path.join(RAW, f"doc-{doc_id}.json")
    if not (os.path.exists(out) and os.path.getsize(out) > 0):
        r = run([CLI, "docs", "documents", "get", "--params",
                 json.dumps({"documentId": doc_id})])
        if r.returncode != 0:
            print(f"  FAIL doc get {doc_id}: rc={r.returncode} {r.stderr[:300]}", flush=True)
            return None
        with open(out, "w") as f:
            f.write(r.stdout)
    d = json.load(open(out))
    chunks = []
    for el in d.get("body", {}).get("content", []):
        para = el.get("paragraph")
        if not para:
            continue
        for e in para.get("elements", []):
            tr = e.get("textRun")
            if tr and tr.get("content"):
                chunks.append(tr["content"])
    return "".join(chunks)

def clean_lyric_text(text, title):
    """Strip leading markdown title line if it duplicates the title; keep the rest verbatim."""
    lines = text.split("\n")
    # drop a leading '# title' line
    if lines and lines[0].strip().startswith("#"):
        lines = lines[1:]
    # drop leading blank lines
    while lines and not lines[0].strip():
        lines = lines[1:]
    return "\n".join(lines).rstrip() + "\n"

def main():
    index_rows = json.load(open("/tmp/index-rows.json"))
    # canonical folder file map: name -> list of (id, mimeType)
    canon = {}
    for page in ("/tmp/canon-page1.json", "/tmp/canon-page2.json"):
        d = json.load(open(page))
        for f in d["files"]:
            canon.setdefault(f["name"], []).append((f["id"], f["mimeType"]))
    cito = {}
    d = json.load(open("/tmp/cito-list.json"))
    for f in d["files"]:
        cito.setdefault(f["name"], []).append((f["id"], f["mimeType"]))

    inventory = []
    unmatched = []
    log = []

    # --- part 1: ozmos 161 tracks ---
    for row in index_rows:
        num = f"{row['track']:02d}"
        fname = row["file"]
        title = row["title"]
        cands = canon.get(fname, [])
        md_ids = [i for i, m in cands if m == "text/markdown"]
        doc_ids = [i for i, m in cands if m == "application/vnd.google-apps.document"]
        text = None
        src_id = None
        src_name = fname
        folder = "RAG/The Living Wiki/creative/music/"
        if num in DOC_TRACKS:
            # canonical source is the Google Doc
            if doc_ids:
                text = doc_text(doc_ids[0])
                src_id = doc_ids[0]
                src_name = fname  # doc carries the same name
            # cross-check against the .md copy if present
            md_text = None
            if md_ids:
                out = os.path.join(RAW, fname)
                if drive_get(md_ids[0], out):
                    md_text = open(out, encoding="utf-8").read()
            if text is not None and md_text is not None:
                # compare stripped lyric bodies
                if clean_lyric_text(md_text, title).strip() != clean_lyric_text(text, title).strip():
                    log.append(f"track {num} {title}: doc and .md differ (doc used)")
                else:
                    log.append(f"track {num} {title}: doc and .md identical")
            elif text is None and md_text is not None:
                text = md_text
                src_id = md_ids[0]
                log.append(f"track {num} {title}: doc read failed, fell back to .md")
        else:
            if md_ids:
                out = os.path.join(RAW, fname)
                if drive_get(md_ids[0], out):
                    text = open(out, encoding="utf-8").read()
                    src_id = md_ids[0]
                else:
                    log.append(f"track {num} {title}: FAILED to download {fname}")
            else:
                log.append(f"track {num} {title}: NO file found in canonical folder for {fname}")
        if text is None:
            unmatched.append({"track": row["track"], "title": title, "file": fname})
            continue
        inventory.append({
            "title": title,
            "track_number": row["track"],
            "collection": "ozmos",
            "source_file_drive_id": src_id,
            "source_file_name": src_name,
            "folder": folder,
            "lyric_text": clean_lyric_text(text, title),
        })
        if row["track"] % 40 == 0:
            print(f"  ozmos {row['track']}/161 done", flush=True)

    # --- part 2: cito nihil old lyrics 01-91 ---
    old_files = sorted(
        [(f["name"], f["id"]) for f in json.load(open("/tmp/cito-list.json"))["files"]
         if f["name"].startswith("old-") and f["name"].endswith(".md")],
        key=lambda x: int(x[0].split("-")[1]))
    for name, fid in old_files:
        out = os.path.join(RAW, name)
        if not drive_get(fid, out):
            log.append(f"cito {name}: FAILED to download")
            unmatched.append({"track": None, "title": name, "file": name})
            continue
        text = open(out, encoding="utf-8").read()
        # title from first '# ' heading, else from filename
        m = re.search(r"(?m)^#\s+(.+)$", text)
        title = m.group(1).strip() if m else name[:-3].replace("-", " ")
        inventory.append({
            "title": title,
            "track_number": None,
            "collection": "cito-nihil-old",
            "source_file_drive_id": fid,
            "source_file_name": name,
            "folder": "RAG/The Living Wiki/creative/music/cito-nihil-lyrics/",
            "lyric_text": clean_lyric_text(text, title),
        })
    print(f"  cito done: {len(old_files)} files", flush=True)

    # --- part 3: old.log.txt (inspect, do not double count) ---
    oldlog = [f for f in json.load(open("/tmp/cito-list.json"))["files"] if f["name"] == "old.log.txt"]
    if oldlog:
        out = os.path.join(RAW, "old.log.txt")
        if drive_get(oldlog[0]["id"], out):
            t = open(out, encoding="utf-8", errors="replace").read()
            log.append(f"old.log.txt: {len(t)} chars, {len(t.splitlines())} lines (source log for the 91 old files; not counted as a separate lyric)")
        else:
            log.append("old.log.txt: FAILED to download")

    # --- write inventory ---
    outpath = os.path.join(OUTDIR, "drive-lyrics.json")
    with open(outpath, "w", encoding="utf-8") as f:
        json.dump(inventory, f, ensure_ascii=False, indent=1)
    with open(os.path.join(OUTDIR, "drive-lyrics-notes.json"), "w") as f:
        json.dump({
            "ozmos_log": {"drive_id": "1gWOuFi_NY8wxy1jP-X481CzfASAAOT8z",
                          "name": "ozmos.log.md",
                          "form": "text/markdown",
                          "folder": "RAG/The Living Wiki/creative/music/",
                          "folder_id": CANON,
                          "lines": 15997,
                          "h1_entries": 137},
            "ozmos_master_index": {"drive_id": "1u_U7VM39liuv6H1_GFM7igPQUPA__i-E",
                                   "name": "ozmos-master-index.md",
                                   "form": "text/markdown",
                                   "rows": 161},
            "unmatched_index_rows": unmatched,
            "log": log,
        }, f, indent=1)
    oz = [e for e in inventory if e["collection"] == "ozmos"]
    ci = [e for e in inventory if e["collection"] == "cito-nihil-old"]
    print(f"DONE: total entries={len(inventory)} ozmos={len(oz)} cito={len(ci)} unmatched_index_rows={len(unmatched)}")
    print("unmatched:", unmatched)
    print("log lines:", len(log))

if __name__ == "__main__":
    main()
