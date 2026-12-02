#!/usr/bin/env python3
"""Crawl RAG / The Living Wiki in Google Drive and build the Explorer dataset.

Privacy rules (hard):
- journal/* : counts + month histogram ONLY. No titles, no bodies, no downloads.
- assessment/* : filenames (structure) only. No bodies, no downloads.
- forensics / Dia Recovery Kit / Daily quit log / Award photo: never included.
- Everything else in the wiki: .md / text files downloaded, Google Docs read via
  docs documents get, plate images downloaded.
"""
import json, os, subprocess, sys, time
from collections import Counter

CLI = "/opt/hatch/bin/hatch_gws_cli"
WIKI = "1Nou2p82H6VBOWMt-JWPDmm4hCkfiv4Rq"
BUILD = os.path.expanduser("~/workspace/vercel-apps/living-wiki-explorer-build")
DL = os.path.join(BUILD, "files")
os.makedirs(DL, exist_ok=True)

def run(args, **kw):
    r = subprocess.run(args, capture_output=True, text=True, **kw)
    if r.returncode != 0:
        raise RuntimeError(f"{args[:4]} failed: {r.stderr[:500]}")
    return r.stdout

def drive_list(parent_id):
    q = f"'{parent_id}' in parents and trashed=false"
    params = json.dumps({"q": q, "pageSize": 100,
                         "fields": "files(id,name,mimeType,modifiedTime,size),nextPageToken"})
    out = run([CLI, "drive", "files", "list", "--params", params])
    d = json.loads(out)
    files = d.get("files", [])
    while d.get("nextPageToken"):
        params = json.dumps({"q": q, "pageSize": 100, "pageToken": d["nextPageToken"],
                             "fields": "files(id,name,mimeType,modifiedTime,size),nextPageToken"})
        d = json.loads(run([CLI, "drive", "files", "list", "--params", params]))
        files += d.get("files", [])
    return files

FOLDER = "application/vnd.google-apps.folder"
DOC = "application/vnd.google-apps.document"

def is_folder(f): return f.get("mimeType", f.get("mime")) == FOLDER

# build artifacts, never wiki content — skipped at every depth of the crawl
CRAWL_SKIP = {"__pycache__", "node_modules", ".antigravitycli"}

# ---- crawl ----
tree = {}
def crawl(folder_id, path, depth, max_depth=4):
    items = drive_list(folder_id)
    node = {"id": folder_id, "path": path, "items": []}
    for f in items:
        if is_folder(f) and f["name"] in CRAWL_SKIP:
            continue
        e = {"id": f["id"], "name": f["name"], "mime": f["mimeType"],
             "modified": f.get("modifiedTime"), "size": f.get("size")}
        if is_folder(f):
            if depth < max_depth:
                e["children"] = crawl(f["id"], path + "/" + f["name"], depth + 1, max_depth)["items"]
            else:
                e["children"] = []
        node["items"].append(e)
    return node

print("crawling wiki tree ...", flush=True)
tree = crawl(WIKI, "The Living Wiki", 0)
with open(os.path.join(BUILD, "tree.json"), "w") as fh:
    json.dump(tree, fh)

def walk_files(node):
    for it in node["items"]:
        if is_folder(it):
            yield from walk_files({"items": it.get("children", [])})
        else:
            yield it

n_files = sum(1 for _ in walk_files(tree))
print("tree saved;", n_files, "files")

# ---- journal histogram only ----
def find(node, name):
    for it in node["items"]:
        if it["name"] == name:
            return it
    return None

journal = find(tree, "journal")
journal_stats = {}
if journal:
    for sub in journal.get("children", []):
        months = Counter()
        count = 0
        for it in sub.get("children", []):
            if is_folder(it):
                continue
            count += 1
            m = (it.get("modified") or "")[:7]
            if m: months[m] += 1
        journal_stats[sub["name"]] = {"count": count, "months": dict(sorted(months.items()))}
    print("journal stats:", json.dumps(journal_stats))
with open(os.path.join(BUILD, "journal-stats.json"), "w") as fh:
    json.dump(journal_stats, fh)

# ---- downloads ----
EXCLUDED_TOP = {"journal", "assessment", ".pytest_cache"}
ALLOWED_MIME = {"text/markdown", "text/plain", "text/csv"}

def safe_name(p):
    return p.replace("/", "__")

def download_file(f, rel_path):
    dest = os.path.join(DL, safe_name(rel_path))
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        return dest
    try:
        run([CLI, "drive", "files", "get", "--params",
             json.dumps({"fileId": f["id"], "alt": "media"}), "--output", dest])
    except Exception as e:
        print("  download failed:", rel_path, e)
        return None
    return dest

def doc_text(doc_id):
    out = run([CLI, "docs", "documents", "get", "--params", json.dumps({"documentId": doc_id})])
    d = json.loads(out)
    parts = []
    for el in d.get("body", {}).get("content", []):
        para = el.get("paragraph")
        if not para: continue
        line = "".join(e.get("textRun", {}).get("content", "") for e in para.get("elements", []))
        style = para.get("paragraphStyle", {}).get("namedStyleType", "")
        if style.startswith("HEADING"):
            lvl = style[-1]
            parts.append("#" * int(lvl) + " " + line.rstrip("\n"))
        else:
            parts.append(line.rstrip("\n"))
    return "\n".join(parts)

downloaded = {}   # rel_path -> local file
doc_bodies = {}   # rel_path -> text
skipped = []

def collect(node, path):
    for it in node["items"]:
        rel = path + "/" + it["name"]
        parts = rel.split("/")
        branch = parts[1] if len(parts) > 1 else ""
        if is_folder(it):
            # skip excluded top-level branches for downloads (but keep structure)
            collect({"items": it.get("children", [])}, rel)
        else:
            if branch in EXCLUDED_TOP:
                continue
            if it["mime"] in ALLOWED_MIME:
                size = int(it.get("size") or 0)
                if size > 300_000:
                    skipped.append((rel, size)); continue
                dest = download_file(it, rel)
                if dest: downloaded[rel] = dest
            elif it["mime"] == DOC:
                # Google Docs: read text (skip huge ones)
                try:
                    txt = doc_text(it["id"])
                    doc_bodies[rel] = txt
                except Exception as e:
                    print("  doc read failed:", rel, str(e)[:200])
                    skipped.append((rel, "doc-read-fail"))

print("downloading allowed text files ...", flush=True)
collect(tree, "The Living Wiki")
print(f"downloaded {len(downloaded)} files, {len(doc_bodies)} docs read, {len(skipped)} skipped")
with open(os.path.join(BUILD, "downloads.json"), "w") as fh:
    json.dump({"files": downloaded, "docs": list(doc_bodies.keys()), "skipped": skipped}, fh, indent=1)
with open(os.path.join(BUILD, "doc-bodies.json"), "w") as fh:
    json.dump(doc_bodies, fh)
print("done")
