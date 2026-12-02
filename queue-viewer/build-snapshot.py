#!/usr/bin/env python3
"""build-snapshot.py — generate the no-JS static snapshot of the agentic queue.

Reads the live /api/queue JSON (fetched with curl, saved to LIVE_JSON) and
writes static HTML under snapshot/ in this project dir:
  snapshot/index.html            — full item list (queue + innovator logs)
  snapshot/items/<name>.html     — one page per queue item (82)
  snapshot/innovator/<name>.html — one page per innovator log (9)

The markdown renderer and the frontmatter/item parsing below are faithful
ports of the same functions in index.html (renderMd, inline, esc,
parseFrontmatter, titleFromBody, parseItem, parseLog, fmtDate, badgesHtml),
so the static pages show exactly what the live tool shows — same titles,
statuses, owners, excerpts, meta, and body rendering. Content is never
edited: item bodies are rendered verbatim from the API payload.

The pages reuse index.html's <style> block verbatim (direction-04 tokens),
so the snapshot keeps the site's design. No JavaScript is emitted at all:
no living-background canvas, no theme toggle — the static pages are plain
HTML + the shared CSS, readable with JS off.

Also refreshes assets/queue-snapshot.json (the built-in fallback the live
page uses when /api/queue fails) with the same live payload, in the exact
SNAP shape the page expects.

Run:  curl -s https://queue.casuconsulto.click/api/queue -o /tmp/live-queue.json
       python3 build-snapshot.py /tmp/live-queue.json
"""
import html
import json
import re
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

HERE = Path(__file__).resolve().parent
CT = ZoneInfo("America/Chicago")

KNOWN = {"from", "to", "type", "status", "owner", "created", "priority",
         "ongoing", "reason", "reason_code", "filed-by", "ticket",
         "source-comm", "converted-to"}
STATUSES = ["open", "in-progress", "stalled", "done"]


def esc(s):
    return html.escape(str(s), quote=True)


def inline(s):
    s = esc(s)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(^|[^*])\*([^\*\n]+)\*", r"\1<em>\2</em>", s)
    s = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)",
               r'<a href="\2" target="_blank" rel="noopener">\1</a>', s)
    return s


def render_md(src):
    lines = (src or "").splitlines()
    out, i = [], 0

    def flush_list(tag, buf):
        out.append("<" + tag + ">" + "".join(
            "<li>" + inline(x) + "</li>" for x in buf) + "</" + tag + ">")

    while i < len(lines):
        line = lines[i]
        if re.match(r"^```", line):
            buf = []
            i += 1
            while i < len(lines) and not re.match(r"^```", lines[i]):
                buf.append(lines[i])
                i += 1
            i += 1
            out.append("<pre><code>" + esc("\n".join(buf)) + "</code></pre>")
            continue
        if (line.startswith("|") and i + 1 < len(lines)
                and re.match(r"^\|[\s:|-]+\|?\s*$", lines[i + 1])):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append(lines[i])
                i += 1

            def cells(r):
                return [c.strip() for c in re.sub(r"^\||\|$", "", r).split("|")]
            head, body_rows = cells(rows[0]), [cells(r) for r in rows[2:]]
            out.append("<table><thead><tr>" + "".join(
                "<th>" + inline(c) + "</th>" for c in head) +
                "</tr></thead><tbody>" + "".join(
                "<tr>" + "".join("<td>" + inline(c) + "</td>" for c in r) +
                "</tr>" for r in body_rows) + "</tbody></table>")
            continue
        h = re.match(r"^(#{1,4})\s+(.*)$", line)
        if h:
            lvl = len(h.group(1))
            out.append(f"<h{lvl}>" + inline(h.group(2)) + f"</h{lvl}>")
            i += 1
            continue
        if re.match(r"^\s*---+\s*$", line) or re.match(r"^\s*\*\*\*+\s*$", line):
            out.append("<hr>")
            i += 1
            continue
        if re.match(r"^>\s?", line):
            qb = []
            while i < len(lines) and re.match(r"^>\s?", lines[i]):
                qb.append(re.sub(r"^>\s?", "", lines[i]))
                i += 1
            out.append("<blockquote>" + "".join(
                "<p>" + inline(x) + "</p>" for x in qb) + "</blockquote>")
            continue
        if re.match(r"^\s*[-*+]\s+", line):
            ub = []
            while i < len(lines) and re.match(r"^\s*[-*+]\s+", lines[i]):
                ub.append(re.sub(r"^\s*[-*+]\s+", "", lines[i]))
                i += 1
            flush_list("ul", ub)
            continue
        if re.match(r"^\s*\d+[.)]\s+", line):
            ob = []
            while i < len(lines) and re.match(r"^\s*\d+[.)]\s+", lines[i]):
                ob.append(re.sub(r"^\s*\d+[.)]\s+", "", lines[i]))
                i += 1
            flush_list("ol", ob)
            continue
        if re.match(r"^\s*$", line):
            i += 1
            continue
        pb = [line]
        i += 1
        while (i < len(lines) and not re.match(r"^\s*$", lines[i])
               and not re.match(r"^(#{1,4})\s", lines[i])
               and not re.match(r"^```", lines[i])
               and not re.match(r"^\s*[-*+]\s+", lines[i])
               and not re.match(r"^\s*\d+[.)]\s+", lines[i])
               and not lines[i].startswith(">")
               and not lines[i].startswith("|")):
            pb.append(lines[i])
            i += 1
        out.append("<p>" + inline(" ".join(pb)) + "</p>")
    return "\n".join(out)


def parse_frontmatter(text):
    fm, body = {}, text or ""
    m = re.match(r"^---\r?\n([\s\S]*?)\r?\n---\r?\n?", body)
    if m:
        for line in m.group(1).splitlines():
            kv = re.match(r"^([A-Za-z_][A-Za-z0-9_-]*):\s*(.*)$", line)
            if kv:
                fm[kv.group(1).lower()] = kv.group(2).strip()
        body = re.sub(r"^---\s*\n", "", body[len(m.group(0)):])
        return fm, body
    lines, i = body.splitlines(), 0
    seen, n = {}, 0
    while i < len(lines) and lines[i].strip() == "":
        i += 1
    if i < len(lines) and re.match(r"^#\s+", lines[i]):
        i += 1
    while i < len(lines) and lines[i].strip() == "":
        i += 1
    head_start = i
    while i < len(lines):
        kv = re.match(r"^([A-Za-z_][A-Za-z0-9_-]*):\s*(.*)$", lines[i])
        if not kv or kv.group(1).lower() not in KNOWN:
            break
        seen[kv.group(1).lower()] = kv.group(2).strip()
        i += 1
        n += 1
    if n >= 2 and seen.get("status"):
        fm = seen
        body = "\n".join(lines[:head_start] + lines[i:]).lstrip("\n")
    return fm, body


def title_from_body(body, name):
    h = re.search(r"^#\s+(.+)$", body, re.M)
    if h:
        return h.group(1).strip()
    slug = re.sub(r"\.md$", "", name, flags=re.I)
    slug = re.sub(r"^\d{4}-\d{2}-\d{2}-\d{4}-", "", slug)
    slug = re.sub(r"^\d{4}-\d{2}-\d{2}-", "", slug)
    return slug.replace("-", " ")


def parse_item(raw):
    fm, body = parse_frontmatter(raw.get("content", ""))
    um = re.search(r"^##\s+updates\s*$", body, re.M | re.I)
    updates = len(re.findall(r"^###\s+", body[um.start():], re.M)) if um else 0
    first_para = ""
    for line in body.splitlines():
        t = line.strip()
        if t and not t.startswith("#") and not t.startswith("---"):
            first_para = re.sub(r"[*_`>]", "", t)
            break
    owner = fm.get("owner", "")
    if not owner:
        om = re.findall(r"^owner:\s*(\S+)\s*$", body, re.M)
        if om:
            owner = om[-1]
    if not owner and raw.get("folder") == "active":
        heads = re.findall(r"^###\s+.+—\s*\S+\s*$", body, re.M)
        if heads:
            hm = re.search(r"—\s*(\S+)\s*$", heads[-1])
            if hm:
                owner = hm.group(1)
    return {
        "id": raw["id"], "name": raw["name"], "folder": raw.get("folder", ""),
        "modified": raw.get("modified", ""), "link": raw.get("link", ""),
        "fm": fm, "body": body, "readError": raw.get("readError", ""),
        "title": title_from_body(body, raw["name"]),
        "status": (fm.get("status") or
                   ("archived" if raw.get("folder") == "archive" else "open")).lower(),
        "from": fm.get("from", ""), "to": fm.get("to", ""),
        "type": fm.get("type", ""), "ticket": fm.get("ticket", ""),
        "filedBy": fm.get("filed-by", ""), "priority": fm.get("priority", ""),
        "owner": owner, "created": fm.get("created", ""),
        "ongoing": bool(re.match(r"^true$", fm.get("ongoing", ""), re.I)),
        "reasonCode": fm.get("reason_code", ""), "reason": fm.get("reason", ""),
        "updates": updates, "excerpt": first_para,
    }


def parse_log(raw):
    fm, body = parse_frontmatter(raw.get("content", ""))
    title_m = re.search(r"^#\s+(.+)$", body, re.M)
    is_index = raw["name"].lower() == "index.md"
    entries, intro = [], ""
    if not is_index:
        cur, in_obs, intro_lines = None, False, []
        for ln in body.splitlines():
            if re.match(r"^##\s+", ln):
                if cur:
                    entries.append(cur)
                    cur = None
                in_obs = bool(re.search(r"observations", ln, re.I))
                continue
            if in_obs:
                em = re.match(r"^- \*\*(.+?)\*\*:?\s*$", ln)
                if em:
                    if cur:
                        entries.append(cur)
                    cur = {"head": em.group(1), "lines": []}
                    continue
                if cur:
                    cur["lines"].append(ln)
                    continue
            if not in_obs and not re.match(r"^#\s", ln):
                intro_lines.append(ln)
        if cur:
            entries.append(cur)
        intro = re.sub(r"\s+", " ", re.sub(
            r"[*_`>]", "", " ".join(intro_lines))).strip()
        parsed = []
        for e in entries:
            dm = re.match(r"^(\d{4}-\d{2}-\d{2})\s*[—–-]\s*(.*)$", e["head"])
            parsed.append({
                "date": dm.group(1) if dm else "",
                "headline": re.sub(r":\s*$", "", dm.group(2) if dm else e["head"]).replace("`", ""),
                "body": "\n".join(e["lines"]).strip(),
            })
        entries = parsed
    return {
        "id": raw["id"], "name": raw["name"], "modified": raw.get("modified", ""),
        "link": raw.get("link", ""),
        "project": re.sub(r"\.md$", "", raw["name"], flags=re.I),
        "title": title_m.group(1).strip() if title_m else re.sub(r"\.md$", "", raw["name"], flags=re.I),
        "isIndex": is_index, "entries": entries, "intro": intro,
        "body": body, "readError": raw.get("readError", ""),
    }


def fmt_date(iso):
    if not iso:
        return "—"
    try:
        d = datetime.fromisoformat(iso.replace("Z", "+00:00"))
        d = d.astimezone(CT)
        h = d.hour % 12 or 12
        return d.strftime(f"%b {d.day}, {h}:%M {'AM' if d.hour < 12 else 'PM'}")
    except ValueError:
        return iso


def pill_class(s):
    return s if s in STATUSES or s == "archived" else "other"


def badges_html(it):
    h = ""
    if it["ticket"]:
        h += '<span class="tnum mono">' + esc(it["ticket"]) + "</span>"
    if it["type"] in ("ticket", "comm"):
        h += '<span class="pill type-' + it["type"] + '">' + it["type"] + "</span>"
    elif it["type"]:
        h += '<span class="tag-arch">' + esc(it["type"]) + "</span>"
    if it["to"] == "pool":
        h += '<span class="pill pool">pool — unclaimed</span>'
    if it["reasonCode"] == "blocked-on-approval":
        h += '<span class="pill approval">awaiting oz’s approval</span>'
    if it["readError"]:
        h += ('<span class="pill" style="border-color:var(--stall);'
              'color:var(--stall)">read failed</span>')
    return h


def slug(name):
    return re.sub(r"\.md$", "", name, flags=re.I)


def page(title, style, body_html, fetched_at):
    return ("<!doctype html>\n<html lang=\"en\">\n<head>\n"
            "<meta charset=\"utf-8\" />\n"
            "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n"
            "<meta name=\"color-scheme\" content=\"light dark\" />\n"
            "<link rel=\"icon\" href=\"data:,\" />\n"
            f"<title>{esc(title)} — agentic queue · static snapshot</title>\n"
            "<link rel=\"stylesheet\" href=\"/assets/shared/css/living-background.css\" />\n"
            "<link rel=\"stylesheet\" href=\"/assets/site.css\" />\n"
            f"{style}\n</head>\n<body>\n{body_html}\n</body>\n</html>\n")


def banner(fetched_at):
    return ('<div class="snap-note"><b>static snapshot</b> · fetched ' + esc(fetched_at) +
            ' · the live view at <a href="/">/</a> shows current data — this '
            'snapshot only changes when the site is redeployed.</div>')


FOOT = ("read-only viewer for agent-projects/queue/ and agent-projects/innovator/ "
        "in google drive — queue statuses: open → in-progress → stalled → done → "
        "archived; items are markdown files with frontmatter and replies under "
        "## updates. two item types: comms (date-named, informal) and tickets "
        "(Q-&lt;number&gt;, created by q); unassigned work goes to: pool for any "
        "worker to claim. innovator logs are one running file per project, "
        "maintained by diogenes (the innovator); observations are dated bullets "
        "under ## observations.")


def main():
    live_path = Path(sys.argv[1])
    data = json.loads(live_path.read_text())
    fetched_at = data["fetchedAt"]
    items = [parse_item(r) for r in data["items"]]
    logs = [parse_log(r) for r in data.get("innovator", [])]
    logs.sort(key=lambda f: (not f["isIndex"], ), reverse=False)
    logs.sort(key=lambda f: f["modified"], reverse=True)
    logs.sort(key=lambda f: not f["isIndex"])

    index_html = (HERE / "index.html").read_text()
    m = re.search(r"<style>[\s\S]*?</style>", index_html)
    style = m.group(0)
    # static pages need no JS-only chrome; the copied <style> is now the tiny
    # tokens/overrides block, layout comes from assets/site.css and the
    # living-background layers from assets/shared/ (both linked in page()).
    extra = ("<style>\n"
             ".snap-note{max-width:1320px;margin:0 auto;padding:12px 18px 0;"
             "font-size:13px;color:var(--ink-dim)}\n"
             ".snap-note a{color:var(--accent)}\n"
             ".snap-list{max-width:1320px;margin:0 auto;padding:12px 18px 40px}\n"
             ".snap-list h2{font-family:var(--font-display);font-weight:400;"
             "text-transform:uppercase;letter-spacing:.02em;margin:26px 0 12px}\n"
             ".snap-list .ticket{margin-bottom:10px;text-decoration:none;color:var(--ink)}\n"
             ".snap-list .ticket:hover{border-color:var(--line2)}\n"
             "header .head-in{max-width:1320px;margin:0 auto}\n"
             ".backbtn{display:inline-block;text-decoration:none}\n"
             "</style>\n")
    style = style + "\n" + extra

    out = HERE / "snapshot"
    (out / "items").mkdir(parents=True, exist_ok=True)
    (out / "innovator").mkdir(parents=True, exist_ok=True)

    active = [i for i in items if i["folder"] != "archive"]
    archived = [i for i in items if i["folder"] == "archive"]
    total_obs = sum(len(f["entries"]) for f in logs)

    # ---- index ----
    def ticket_row(it):
        return ('<a class="ticket" href="items/' + esc(slug(it["name"])) + '.html">'
                '<span class="t-top"><span class="pill ' + pill_class(it["status"]) + '">' +
                esc(it["status"]) + "</span>" +
                ('<span class="tag-arch">archived</span>' if it["folder"] == "archive" else "") +
                ('<span class="pill ongoing">ongoing loop</span>' if it["ongoing"] else "") +
                badges_html(it) + "</span>" +
                '<span class="t-title" style="display:block">' + esc(it["title"]) + "</span>" +
                ('<span class="t-excerpt" style="display:block">' + esc(it["excerpt"]) + "</span>"
                 if it["excerpt"] else "") +
                '<span class="t-meta"><span>' + esc(it["from"] or "?") + " → " +
                esc(it["to"] or "?") + "</span>" +
                ("<span>owner: " + esc(it["owner"]) + "</span>" if it["owner"] else "") +
                ("<span>" + str(it["updates"]) +
                 (" update" if it["updates"] == 1 else " updates") + "</span>"
                 if it["updates"] else "") +
                "<span>mod " + esc(fmt_date(it["modified"])) + "</span></span></a>")

    def log_row(f):
        return ('<a class="ticket" href="innovator/' + esc(slug(f["name"])) + '.html">'
                '<span class="t-top"><span class="pill ' +
                ("archived" if f["isIndex"] else "in-progress") + '">' +
                ("index" if f["isIndex"] else "project log") + "</span></span>" +
                '<span class="t-title" style="display:block">' +
                esc(f["title"] if f["isIndex"] else f["project"]) + "</span>" +
                ('<span class="t-excerpt" style="display:block">' + esc(f["intro"]) + "</span>"
                 if f["intro"] else "") +
                '<span class="t-meta">' +
                ("" if f["isIndex"] else "<span>" + str(len(f["entries"])) +
                 (" observation" if len(f["entries"]) == 1 else " observations") + "</span>") +
                "<span>mod " + esc(fmt_date(f["modified"])) + "</span></span></a>")

    index_body = (
        '<header><div class="head-in"><h1>agentic queue<span class="dot">.</span></h1>'
        '<div class="src"><span class="pulse"></span><span>static snapshot</span></div>'
        '<div class="head-actions"><a class="btn primary" href="/">live view</a></div>'
        "</div></header>\n" + banner(fetched_at) +
        '<main class="snap-list">\n'
        f"<h2>queue · {len(items)} items ({len(active)} open, {len(archived)} archived)</h2>\n" +
        "\n".join(ticket_row(i) for i in items) +
        f"\n<h2>innovator logs · {len(logs)} files · {total_obs} observations</h2>\n" +
        "\n".join(log_row(f) for f in logs) +
        "\n</main>\n<footer>" + FOOT + "</footer>\n")
    (out / "index.html").write_text(page("agentic queue — snapshot", style, index_body, fetched_at))

    # ---- item pages ----
    for it in items:
        parts = re.split(r"^##\s+updates\s*$", it["body"], flags=re.M | re.I)
        main_html = render_md(parts[0])
        updates_html = ""
        if len(parts) > 1:
            rest = "\n## updates\n".join(parts[1:])
            entries = re.split(r"^###\s+", rest, flags=re.M)[1:]
            blocks = []
            for e in entries:
                nl = e.find("\n")
                head, body = (e, "") if nl < 0 else (e[:nl], e[nl + 1:])
                blocks.append('<div class="update"><h4>' + esc(head.strip()) +
                              '</h4><div class="md">' + render_md(body) + "</div></div>")
            updates_html = ('<div class="updates-h">updates · ' + str(len(entries)) + "</div>" +
                            "".join(blocks))
        meta = [("status", it["status"] + (" · archived" if it["folder"] == "archive" else "")),
                ("type", it["type"] or "—"),
                ("from", it["from"] or "—"), ("to", it["to"] or "—"),
                ("owner", it["owner"] or "—"),
                ("created", it["created"] or "—"),
                ("modified", fmt_date(it["modified"]))]
        if it["ticket"]:
            meta.insert(1, ("ticket", it["ticket"]))
        if it["filedBy"]:
            meta.append(("filed by", it["filedBy"]))
        if it["priority"]:
            meta.append(("priority", it["priority"]))
        if it["reasonCode"]:
            meta.append(("reason code", it["reasonCode"]))
        body_html = ('<div class="read-err"><b>couldn’t load this item’s body — ' +
                     esc(it["readError"]) + ".</b><br>the file is still listed, but its text "
                     "failed to download, so there is no body to show.</div>") if it["readError"] \
            else ('<div class="md">' + main_html + "</div>" + updates_html)
        detail = (
            '<header><div class="head-in"><h1>agentic queue<span class="dot">.</span></h1>'
            '<div class="src"><span class="pulse"></span><span>static snapshot</span></div>'
            '<div class="head-actions"><a class="btn" href="/snapshot/">all items</a> '
            '<a class="btn primary" href="/">live view</a></div></div></header>\n' +
            banner(fetched_at) +
            '<main class="board"><article class="detail" style="grid-column:1 / -1">'
            '<div class="detail-head">'
            '<a class="btn backbtn" href="/snapshot/">← all items</a> '
            '<span class="t-top"><span class="pill ' + pill_class(it["status"]) + '">' +
            esc(it["status"]) + "</span>" +
            ('<span class="tag-arch">in archive/</span>' if it["folder"] == "archive"
             else '<span class="tag-arch">in queue/</span>') +
            ('<span class="pill ongoing">ongoing loop</span>' if it["ongoing"] else "") +
            badges_html(it) + "</span>" +
            "<h2>" + esc(it["title"]) + "</h2>" +
            '<div class="fname mono">' + esc(it["name"]) +
            (' · <a href="' + esc(it["link"]) + '" target="_blank" rel="noopener">open in drive</a>'
             if it["link"] else "") + "</div>" +
            '<dl class="meta-grid">' + "".join(
                "<div><dt>" + k + "</dt><dd>" + esc(v) + "</dd></div>" for k, v in meta) +
            "</dl></div>" +
            (('<div class="reason"><b>stalled — ' + esc(it["reasonCode"] or "reason") + ":</b> " +
              esc(it["reason"]) + "</div>") if it["reason"] else "") +
            '<div class="detail-body">' + body_html + "</div>"
            "</article></main>\n<footer>" + FOOT + "</footer>\n")
        (out / "items" / (slug(it["name"]) + ".html")).write_text(
            page(it["title"], style, detail, fetched_at))

    # ---- innovator pages ----
    for f in logs:
        if f["isIndex"]:
            body_html = '<div class="detail-body"><div class="md">' + render_md(f["body"]) + "</div></div>"
        else:
            shown = f["entries"]
            body_html = ('<div class="detail-body">' +
                         (('<div class="md"><p>' + esc(f["intro"]) + "</p></div>") if f["intro"] else "") +
                         '<div class="updates-h">observations · ' + str(len(shown)) + "</div>" +
                         "".join('<div class="update"><h4>' +
                                 esc((e["date"] + " — " if e["date"] else "") + e["headline"]) +
                                 '</h4><div class="md">' + render_md(e["body"]) + "</div></div>"
                                 for e in shown) + "</div>")
        err_html = ('<div class="read-err"><b>couldn’t load this log’s text — ' +
                    esc(f["readError"]) + ".</b><br>the file is still listed, but its text "
                    "failed to download.</div>") if f["readError"] else ""
        detail = (
            '<header><div class="head-in"><h1>agentic queue<span class="dot">.</span></h1>'
            '<div class="src"><span class="pulse"></span><span>static snapshot</span></div>'
            '<div class="head-actions"><a class="btn" href="/snapshot/">all items</a> '
            '<a class="btn primary" href="/">live view</a></div></div></header>\n' +
            banner(fetched_at) +
            '<main class="board"><article class="detail" style="grid-column:1 / -1">'
            '<div class="detail-head">'
            '<a class="btn backbtn" href="/snapshot/">← all logs</a> '
            '<span class="t-top"><span class="pill ' +
            ("archived" if f["isIndex"] else "in-progress") + '">' +
            ("index" if f["isIndex"] else "project log") + "</span>" +
            '<span class="tag-arch">in innovator/</span></span>' +
            "<h2>" + esc(f["title"]) + "</h2>" +
            '<div class="fname mono">' + esc(f["name"]) +
            (' · <a href="' + esc(f["link"]) + '" target="_blank" rel="noopener">open in drive</a>'
             if f["link"] else "") + "</div>" +
            '<dl class="meta-grid"><div><dt>observations</dt><dd>' + str(len(f["entries"])) +
            "</dd></div><div><dt>modified</dt><dd>" + esc(fmt_date(f["modified"])) +
            "</dd></div></dl></div>" + err_html + body_html +
            "</article></main>\n<footer>" + FOOT + "</footer>\n")
        (out / "innovator" / (slug(f["name"]) + ".html")).write_text(
            page(f["title"], style, detail, fetched_at))

    # ---- refresh the built-in fallback snapshot ----
    snap = {k: data[k] for k in
            ("fetchedAt", "queueFolderId", "archiveFolderId",
             "innovatorFolderId", "innovatorFetchedAt", "items", "innovator")}
    (HERE / "assets" / "queue-snapshot.json").write_text(
        json.dumps(snap, indent=1, ensure_ascii=False) + "\n")

    print(f"wrote {len(items)} item pages + {len(logs)} innovator pages + index")
    print(f"fetchedAt: {fetched_at}")


if __name__ == "__main__":
    main()
