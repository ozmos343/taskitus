#!/usr/bin/env python3
"""Pull oz's full Suno library (read-only) plus full per-song metadata.

Step 1: page library-list (limit 50) to ~/workspace/suno-database/suno-library.json.
Step 2: audio-retrieve every clip id, appending incrementally to
suno-library-full.jsonl, then assemble suno-library-full.json.
Failures are recorded and skipped, never fatal.
"""
import json
import sys
import time

sys.path.insert(0, "/home/hatch/workspace/custom-connectors/custom.suno/bin")
from client import Client, McpError

OUT_DIR = "/home/hatch/workspace/suno-database"
LIBRARY_PATH = f"{OUT_DIR}/suno-library.json"
FULL_JSONL_PATH = f"{OUT_DIR}/suno-library-full.jsonl"
FULL_JSON_PATH = f"{OUT_DIR}/suno-library-full.json"
FAILURES_PATH = f"{OUT_DIR}/suno-retrieve-failures.json"


def unwrap(result):
    """MCP tools/call returns {"content": [{"type": "text", "text": "<json>"}]}."""
    for part in result.get("content", []):
        if part.get("type") == "text":
            return json.loads(part["text"])
    raise RuntimeError(f"no text content in tool result: {result!r}")


def main():
    client = Client()
    client.initialize()
    print("initialized; protocol", client.protocol, flush=True)

    # Step 1: page the library.
    all_items = []
    cursor = None
    page = 0
    while True:
        page += 1
        params = {"limit": 50}
        if cursor:
            params["cursor"] = cursor
        result = client.send("tools/call", {"name": "library-list", "arguments": params})
        data = unwrap(result)
        items = data.get("items", [])
        all_items.extend(items)
        cursor = data.get("next_cursor")
        print(f"page {page}: +{len(items)} items (total {len(all_items)}), "
              f"next_cursor={'yes' if cursor else 'no'}", flush=True)
        if not cursor:
            break
        time.sleep(0.2)

    with open(LIBRARY_PATH, "w") as f:
        json.dump(all_items, f, indent=2, ensure_ascii=False)
    print(f"saved {len(all_items)} library items to {LIBRARY_PATH}", flush=True)

    # Step 2: full metadata per clip, incremental JSONL.
    failures = []
    done_ids = set()
    # Resume support: skip ids already in the JSONL if re-run.
    try:
        with open(FULL_JSONL_PATH) as f:
            for line in f:
                try:
                    done_ids.add(json.loads(line)["id"])
                except Exception:
                    pass
        print(f"resuming: {len(done_ids)} already retrieved", flush=True)
    except FileNotFoundError:
        pass

    succeeded = len(done_ids)
    total = len(all_items)
    with open(FULL_JSONL_PATH, "a") as out:
        for i, item in enumerate(all_items, 1):
            clip_id = item["id"]
            if clip_id in done_ids:
                continue
            try:
                result = client.send(
                    "tools/call",
                    {"name": "audio-retrieve", "arguments": {"id": clip_id}},
                )
                full = unwrap(result)
                out.write(json.dumps(full, ensure_ascii=False) + "\n")
                out.flush()
                done_ids.add(clip_id)
                succeeded += 1
            except Exception as exc:  # noqa: BLE001 - record and keep going
                failures.append({"id": clip_id, "title": item.get("title"),
                                 "error": str(exc)})
                print(f"FAILED {clip_id} ({item.get('title')}): {exc}", flush=True)
            if i % 25 == 0:
                print(f"retrieve progress: {i}/{total} scanned, "
                      f"{succeeded} ok, {len(failures)} failed", flush=True)
            time.sleep(0.2)

    with open(FAILURES_PATH, "w") as f:
        json.dump(failures, f, indent=2, ensure_ascii=False)

    # Assemble the full JSON array from the JSONL.
    full_items = []
    with open(FULL_JSONL_PATH) as f:
        for line in f:
            line = line.strip()
            if line:
                full_items.append(json.loads(line))
    with open(FULL_JSON_PATH, "w") as f:
        json.dump(full_items, f, indent=2, ensure_ascii=False)

    created = [it.get("created_at") for it in all_items if it.get("created_at")]
    print("=== SUMMARY ===")
    print(f"library total: {len(all_items)}")
    print(f"date range: {min(created) if created else 'n/a'} .. "
          f"{max(created) if created else 'n/a'}")
    print(f"audio-retrieve succeeded: {succeeded}")
    print(f"audio-retrieve failed: {len(failures)}")
    print(f"files: {LIBRARY_PATH}, {FULL_JSON_PATH}, {FULL_JSONL_PATH}, {FAILURES_PATH}")


if __name__ == "__main__":
    main()
