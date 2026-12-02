#!/usr/bin/env python3
"""Copy shared/css and shared/js into every property's assets/shared/.

Single source of truth: ~/workspace/vercel-apps/shared/
Run after editing anything in shared/, before redeploying properties.
Usage: python3 ~/workspace/vercel-apps/shared/sync-shared.py [--check]
  --check: verify copies match source, do not write.
"""
import os, sys, shutil, hashlib, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHARED = os.path.join(ROOT, "shared")
SKIP = {"shared", "ozmos-343", "living-wiki-explorer-build", "__pycache__"}

def md5(path):
    h = hashlib.md5()
    with open(path, "rb") as f:
        h.update(f.read())
    return h.hexdigest()[:12]

def main():
    check = "--check" in sys.argv
    src_files = []
    for sub in ("css", "js"):
        d = os.path.join(SHARED, sub)
        for fn in sorted(os.listdir(d)):
            if fn.endswith((".css", ".js")):
                src_files.append(os.path.join(sub, fn))
    props = []
    for name in sorted(os.listdir(ROOT)):
        pdir = os.path.join(ROOT, name)
        if not os.path.isdir(pdir) or name in SKIP or name.startswith("."):
            continue
        # only dirs that are Vercel projects (have .vercel/project.json)
        if not os.path.exists(os.path.join(pdir, ".vercel", "project.json")):
            continue
        props.append(name)
    manifest = {}
    for prop in props:
        dest_base = os.path.join(ROOT, prop, "assets", "shared")
        for rel in src_files:
            src = os.path.join(SHARED, rel)
            dst = os.path.join(dest_base, rel)
            if check:
                if not os.path.exists(dst):
                    print(f"{prop}: MISSING {rel}")
                elif md5(dst) != md5(src):
                    print(f"{prop}: STALE {rel} (src {md5(src)} vs dst {md5(dst)})")
                else:
                    print(f"{prop}: ok {rel}")
            else:
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                shutil.copy2(src, dst)
                print(f"{prop}: synced {rel}")
        manifest[prop] = {rel: md5(os.path.join(SHARED, rel)) for rel in src_files}
    if not check:
        with open(os.path.join(SHARED, "manifest.json"), "w") as f:
            json.dump(manifest, f, indent=1)
        print(f"synced {len(props)} properties, manifest written to shared/manifest.json")

if __name__ == "__main__":
    main()
