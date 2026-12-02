#!/usr/bin/env python3
"""Download art plate images + index/meta text, deduped.
Rule: for each plate number keep the folder copy that contains an image;
plates 21-23 have empty folders, their images are the loose plate-*.jpg files.
"""
import json, os, subprocess
CLI = "/opt/hatch/bin/hatch_gws_cli"
APP = os.path.expanduser("~/workspace/vercel-apps/living-wiki-explorer")
BUILD = os.path.expanduser("~/workspace/vercel-apps/living-wiki-explorer-build")
PLATES = os.path.join(APP, "plates")
os.makedirs(PLATES, exist_ok=True)

def run(args):
    r = subprocess.run(args, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"{args[:4]} failed: {r.stderr[:400]}")
    return r.stdout

def doc_text(doc_id):
    d = json.loads(run([CLI, "docs", "documents", "get", "--params",
                        json.dumps({"documentId": doc_id})]))
    parts = []
    for el in d.get("body", {}).get("content", []):
        para = el.get("paragraph")
        if not para:
            continue
        line = "".join(e.get("textRun", {}).get("content", "") for e in para.get("elements", []))
        style = para.get("paragraphStyle", {}).get("namedStyleType", "")
        if style.startswith("HEADING"):
            parts.append("#" * int(style[-1]) + " " + line.rstrip("\n"))
        else:
            parts.append(line.rstrip("\n"))
    return "\n".join(parts)

def dl_file(fid, dest):
    run([CLI, "drive", "files", "get", "--params",
         json.dumps({"fileId": fid, "alt": "media"}), "--output", dest])
    return dest

res = json.load(open(os.path.join(BUILD, "plate-folders.json")))
# group by plate number (first 2 chars of folder name)
from collections import defaultdict
groups = defaultdict(list)
for fid, r in res.items():
    num = r["name"][:2]
    groups[num].append((fid, r))

def is_img(name):
    return name.lower().endswith((".jpg", ".jpeg", ".png"))

plates = {}
for num in sorted(groups):
    cands = groups[num]
    # prefer a copy with an image; among those, the one with the most files
    with_img = [(fid, r) for fid, r in cands if any(is_img(c[0]) for c in r["children"])]
    pool = with_img or cands
    fid, r = max(pool, key=lambda fr: len(fr[1]["children"]))
    img = [c for c in r["children"] if is_img(c[0])]
    meta = [c for c in r["children"] if c[0] == "meta.md"]
    idx = [c for c in r["children"] if c[0] == "index.md"]
    plates[num] = {"folder": r["name"], "folder_id": fid,
                   "dup_copies": len(cands),
                   "img": img[0] if img else None,
                   "meta": meta[0] if meta else None,
                   "index": idx[0] if idx else None}

# loose jpgs cover 21-23
tree = json.load(open(os.path.join(BUILD, "tree.json")))
def kids(node): return node.get("children", node.get("items", []))
def find(node, name):
    for it in kids(node):
        if it["name"] == name: return it
cr = find(tree, "creative"); art = find(cr, "art"); vis = find(art, "visual")
plates_node = find(vis, "plates")
loose = {}
for it in kids(plates_node):
    if it.get("mime", "").startswith("image/"):
        loose[it["name"]] = it
loose_map = {"21": "plate-shroom-spore-monolith.jpg",
             "22": "plate-awareness-manuscript-column.jpg",
             "23": "plate-nak-monolith-prism-crown.jpg"}
for num, fname in loose_map.items():
    if num in plates and not plates[num]["img"] and fname in loose:
        plates[num]["img"] = (loose[fname]["name"], loose[fname]["mime"],
                              loose[fname].get("size"), loose[fname]["id"])
        plates[num]["img_from_loose"] = True

out = {}
for num, p in sorted(plates.items()):
    entry = {"num": num, "name": p["folder"][3:], "dup_copies": p["dup_copies"]}
    if p["img"]:
        # img tuple is (name, mime, size, id) from list, or (name, mime, size) from plate-folders
        img = p["img"]
        img_id = img[3] if len(img) > 3 else None
        if img_id is None:
            # look up id from plate-folders children
            for c in res[p["folder_id"]]["children"]:
                if c[0] == img[0]:
                    img_id = c[0] and None
            # fall back: list folder again to get ids
            params = json.dumps({"q": f"'{p['folder_id']}' in parents and trashed=false",
                                 "pageSize": 20, "fields": "files(id,name,mimeType)"})
            files = json.loads(run([CLI, "drive", "files", "list", "--params", params])).get("files", [])
            for f in files:
                if f["name"] == img[0]:
                    img_id = f["id"]
        # detect real type from magic bytes after download
        tmp = os.path.join(PLATES, f"tmp-{num}")
        dl_file(img_id, tmp)
        with open(tmp, "rb") as fh:
            magic = fh.read(3)
        ext = "jpg" if magic[:2] == b"\xff\xd8" else ("png" if magic == b"\x89PN" else "jpg")
        dest = os.path.join(PLATES, f"{num}.{ext}")
        os.replace(tmp, dest)
        entry["image"] = f"plates/{num}.{ext}"
        entry["image_size"] = os.path.getsize(dest)
    if p.get("img_from_loose"):
        entry["image_from_loose_file"] = True
    # index.md (text) and meta.md (Google Doc) -> text
    for key in ("index", "meta"):
        c = p.get(key)
        if not c:
            continue
        # c is (name, mime, size[, id]) -- need id; re-list folder
        params = json.dumps({"q": f"'{p['folder_id']}' in parents and trashed=false",
                             "pageSize": 20, "fields": "files(id,name,mimeType)"})
        files = json.loads(run([CLI, "drive", "files", "list", "--params", params])).get("files", [])
        f = next((x for x in files if x["name"] == c[0]), None)
        if not f:
            continue
        if f["mimeType"] == "application/vnd.google-apps.document":
            try:
                entry[key] = doc_text(f["id"])
            except Exception as e:
                print("  doc read failed", num, key, str(e)[:150])
        else:
            tmp = os.path.join(PLATES, f"tmp-{num}-{key}")
            dl_file(f["id"], tmp)
            with open(tmp, encoding="utf-8", errors="replace") as fh:
                entry[key] = fh.read()
            os.remove(tmp)
    out[num] = entry
    print(num, entry["name"], "img:", entry.get("image"), "meta:", bool(entry.get("meta")),
          "index:", bool(entry.get("index")), "dups:", p["dup_copies"])

json.dump(out, open(os.path.join(BUILD, "plates.json"), "w"), indent=1)
print("plates with images:", sum(1 for v in out.values() if v.get("image")), "/", len(out))
print("missing image:", [n for n, v in out.items() if not v.get("image")])
