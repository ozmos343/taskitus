#!/usr/bin/env python3
"""Build data.json for the Living Wiki Explorer from the crawl output.

Privacy rules enforced here:
- journal: counts + month histogram ONLY. No entry names, no bodies.
- assessment (wiki branch) + agent-projects/assessment: filenames only, no bodies.
- forensics / Dia Recovery Kit / Daily quit log / Award photo: never included
  (listed by name only in the `excluded` note).
- lyrics/ + cito-nihil-lyrics/ + deviantart-photoshopphreek/: titles only
  (lyrics live in the Lyrics Database; deviantart needs oz's call).
- Night Packet Topic Queue: titles only (backlog, not posts).
- watcher-log/: titles only.
- plates: plates.json is authoritative (deduped); folder children not listed.
"""
import hashlib, json, os, re

APP = os.path.expanduser("~/workspace/vercel-apps/living-wiki-explorer")
BUILD = os.path.expanduser("~/workspace/vercel-apps/living-wiki-explorer-build")
tree = json.load(open(os.path.join(BUILD, "tree.json")))
dl = json.load(open(os.path.join(BUILD, "downloads.json")))
docs = json.load(open(os.path.join(BUILD, "doc-bodies.json")))
plates = json.load(open(os.path.join(BUILD, "plates.json")))
jstats = json.load(open(os.path.join(BUILD, "journal-stats.json")))

FILES = dl["files"]          # rel path -> local path
DOCS = docs                  # rel path -> text
BODY_CAP = 80_000

def kids(node):
    return node.get("children", node.get("items", []))

def clean_title(name):
    t = name
    t = re.sub(r"\.(md|txt|csv|epub|pdf|jpg|jpeg|png|db|log|json)$", "", t, flags=re.I)
    t = re.sub(r"\s+[0-9a-f]{32}$", "", t)          # hex-suffix id
    t = re.sub(r"\s+37cec7a2f9b28[0-9a-f]*$", "", t)
    t = re.sub(r"\s+3f[0-9a-f]{6,}$", "", t)
    t = re.sub(r"\s+3f8ec7a2f9b28[0-9a-f]*$", "", t)
    t = t.replace("_", " ")
    t = re.sub(r"\s+", " ", t).strip(" -")
    return t or name

def entry_id(rel):
    return hashlib.md5(rel.encode()).hexdigest()[:12]

def body_for(rel):
    """Return (body, truncated?) for a downloaded file or doc, or (None, False)."""
    if rel in DOCS:
        b = DOCS[rel]
        b = redact(b)
        return (b[:BODY_CAP] + "\n\n[…truncated…]" if len(b) > BODY_CAP else b, len(b) > BODY_CAP)
    if rel in FILES:
        try:
            with open(FILES[rel], encoding="utf-8", errors="replace") as fh:
                b = fh.read()
        except Exception:
            return None, False
        b = redact(b)
        return (b[:BODY_CAP] + "\n\n[…truncated…]" if len(b) > BODY_CAP else b, len(b) > BODY_CAP)
    return None, False

# Privacy redactions applied to every body before it ships:
# - the forensic report filename + the forensics folder/report Drive IDs
#   (the reorg manifest names them; the report itself is never included)
# - dated journal page-photo filenames (they carry journal entry titles)
REDACTIONS = [
    (r"Matthew_Walton_Forensic_Investigation_Report\.md", "[forensic report — held private]"),
    (r"13NlWQtWnq_HsKl5ede7t8biku-4R-Wai", "[id withheld]"),
    (r"1mVWSzrNnCwKQILQuYZSvvEswfev_FWA0", "[id withheld]"),
    (r"\d{4}-\d{2}-\d{2}-[a-z0-9][a-z0-9-]*(?:-p\d+)?\.png", "[journal page photo — held back]"),
]
def redact(text):
    for pat, rep in REDACTIONS:
        text = re.sub(pat, rep, text)
    return text

# rel-path prefixes whose entries are titles-only
TITLES_ONLY = [
    "The Living Wiki/creative/music/lyrics/",
    "The Living Wiki/creative/music/cito-nihil-lyrics/",
    "The Living Wiki/creative/music/deviantart-photoshopphreek/",
    "The Living Wiki/Night Packet — Topic Queue/",
    "The Living Wiki/agent-projects/queue/watcher-log/",
]
def titles_only(rel):
    return any(rel.startswith(p) for p in TITLES_ONLY)

def is_excluded(rel):
    return rel.startswith("The Living Wiki/assessment/") or \
        "/assessment/" in rel and rel.startswith("The Living Wiki/agent-projects/")

def build_entries(node, rel):
    """Return (entries, subfolders) for a tree node."""
    entries, subs = [], []
    for it in kids(node):
        r = rel + "/" + it["name"]
        if it.get("mime", "").endswith("folder"):
            subs.append((it, r))
        else:
            entries.append(make_entry(it, r))
    return entries, subs

def make_entry(it, rel):
    name = it["name"]
    e = {"id": entry_id(rel), "path": rel, "title": clean_title(name),
         "file": name, "kind": "file",
         "modified": (it.get("modified") or "")[:10], "size": it.get("size")}
    mime = it.get("mime", "")
    if mime in ("text/markdown", "text/plain", "text/csv"):
        e["kind"] = "md"
    elif mime == "application/vnd.google-apps.document":
        e["kind"] = "doc"
    elif mime.startswith("image/"):
        e["kind"] = "image"
    if is_excluded(rel):
        e["body"] = None
        e["locked"] = True
        return e
    if titles_only(rel):
        e["body"] = None
        return e
    body, trunc = body_for(rel)
    e["body"] = body
    e["truncated"] = trunc
    if body:
        e["excerpt"] = re.sub(r"\s+", " ", body)[:220]
    return e

def branch_description(node, rel):
    """First paragraph of the branch index.md / about-*.md, if downloaded."""
    for it in kids(node):
        if it["name"] in ("index.md",) or it["name"].startswith("about-"):
            body, _ = body_for(rel + "/" + it["name"])
            if body:
                paras = [p.strip() for p in body.split("\n\n") if p.strip()]
                for p in paras:
                    if p.startswith("#"):
                        continue
                    return re.sub(r"\s+", " ", p)[:400]
    return None

def raw_total(node):
    """True recursive file count under a raw tree node (files only)."""
    n = 0
    for it in kids(node):
        if it.get("mime", "").endswith("folder"):
            n += raw_total(it)
        else:
            n += 1
    return n

def build_branch(node, rel, depth=0):
    name = node["name"]
    entries, subs = build_entries(node, rel)
    # plates: replace raw folder children with the deduped gallery
    if rel == "The Living Wiki/creative/art/visual/plates":
        subs = []
        entries = []
    b = {"id": entry_id(rel), "name": name, "path": rel,
         "kind": "branch", "count": len(entries) + len(subs),
         "entries": entries, "sub": []}
    desc = branch_description(node, rel)
    if desc:
        b["description"] = desc
    for sub_node, sub_rel in subs:
        if depth < 3:
            b["sub"].append(build_branch(sub_node, sub_rel, depth + 1))
        else:
            # depth-capped stub: count is the true recursive file total,
            # so the empty-folder prune can tell a stub with files from an
            # actually-empty folder (never count bare subfolders as entries)
            cnt = raw_total(sub_node)
            b["sub"].append({"id": entry_id(sub_rel), "name": sub_node["name"],
                             "path": sub_rel, "kind": "branch", "count": cnt,
                             "entries": [], "sub": []})
    return b

branches = []
root_files = []
for it in kids(tree):
    rel = "The Living Wiki/" + it["name"]
    if it.get("mime", "").endswith("folder"):
        if it["name"] == ".pytest_cache":
            continue
        branches.append(build_branch(it, rel))
    else:
        if it["name"] == "assessment_backup_20261111.tar.gz":
            continue
        root_files.append(make_entry(it, rel))

# journal -> locked, stats only
journal_stats = {}
total_j = 0
for sub, st in jstats.items():
    if sub == "index.md":
        continue
    journal_stats[sub] = st
    total_j += st["count"]
journal_branch = {"id": entry_id("The Living Wiki/journal"), "name": "journal",
                  "path": "The Living Wiki/journal", "kind": "locked",
                  "count": total_j, "entries": [], "sub": [],
                  "description": "Journal entries, 2026-10-26 to 2026-11-19. Content is held back: "
                  "most entries are recovery/health-adjacent. Entries are published only one by one, "
                  "with oz's per-entry confidentiality check. Shown here as structure only.",
                  "journal": journal_stats}
branches = [journal_branch if b["name"] == "journal" else b for b in branches]

# assessment -> locked structure (filenames already in entries, bodies stripped)
for b in branches:
    if b["name"] == "assessment":
        b["kind"] = "locked"
        b["description"] = ("The Markus dossier — self-assessment, claims, evidence, alignment. "
                            "File names only; content is held back until oz decides whether it is public.")

# wiki root files branch
wiki_branch = {"id": entry_id("The Living Wiki/wiki"), "name": "about the wiki",
               "path": "The Living Wiki", "kind": "branch",
               "count": len(root_files), "entries": root_files, "sub": [],
               "description": "Top-level wiki files: index, changelog, todo, and the night-packet system docs."}
branches.append(wiki_branch)

# order branches: put the big readable ones first, locked last
order = ["creative", "Essays & Compendiums", "Night Packets", "Night Packet — Topic Queue",
         "motifs", "notes", "identity", "hypotheses", "technomancy", "projects",
         "agent-projects", "prompts", "methods", "templates", "tarot", "Raw Sources",
         "journal", "assessment", "about the wiki"]
branches.sort(key=lambda b: order.index(b["name"]) if b["name"] in order else 99)

# hide empty folders (build time): drop any branch whose total entry count
# (own + descendants) is 0. locked branches (journal, assessment) are exempt
# — they render counts/structure by design, not entries. 1–3-entry folders
# are real content and are NOT hidden.
def total_entries(b):
    n = len(b.get("entries", []))
    for s in b.get("sub", []):
        n += total_entries(s)
    if not b.get("entries") and not b.get("sub"):
        # leaf / depth-capped stub: stored count is the authoritative total
        n = b.get("count", 0)
    return n

def prune_empty(b):
    if b.get("kind") == "locked":
        return True
    kept = []
    for s in b.get("sub", []):
        if prune_empty(s):
            kept.append(s)
    b["sub"] = kept
    b["count"] = len(b.get("entries", [])) + len(kept)
    return total_entries(b) > 0

branches = [b for b in branches if prune_empty(b)]

n_entries = 0
n_readable = 0
def count(b):
    global n_entries, n_readable
    n_entries += len(b["entries"])
    n_readable += sum(1 for e in b["entries"] if e.get("body"))
    for s in b.get("sub", []):
        count(s)
for b in branches:
    count(b)

data = {
    "generated": "2026-11-23",
    "source": "RAG / The Living Wiki (Google Drive)",
    "stats": {"branches": len(branches), "entries": n_entries, "readable": n_readable,
              "plates": len(plates), "journal_entries": total_j},
    "branches": branches,
    "plates": [{"num": n, "name": v["name"], "image": v.get("image"),
                "meta": v.get("meta"), "index": v.get("index"),
                "dup_copies": v.get("dup_copies", 1),
                "image_from_loose_file": v.get("image_from_loose_file", False)}
               for n, v in sorted(plates.items())],
    "excluded": [
        {"name": "forensics (Matthew Walton laptop)", "reason": "private — never included"},
        {"name": "Dia Recovery Kit.pdf", "reason": "recovery/health — never included"},
        {"name": "Daily quit log", "reason": "health — never included"},
        {"name": "Recovery Unplugged Award photo", "reason": "recovery — never included without explicit say-so"},
        {"name": "journal entry bodies", "reason": "held back — per-entry confidentiality check required"},
        {"name": "assessment / Markus dossier content", "reason": "held back — oz decides whether it is public"},
    ],
}
with open(os.path.join(APP, "data.json"), "w") as fh:
    json.dump(data, fh)
print("branches:", len(branches))
print("entries:", n_entries, "readable:", n_readable)
print("data.json size MB:", os.path.getsize(os.path.join(APP, "data.json")) / 1e6)
for b in branches:
    print(f"  {b['name']:28s} kind={b['kind']:7s} count={b['count']}")
