#!/usr/bin/env python3
"""Generate no-JS static pages for suno-explorer.

Reads ~/workspace/vercel-apps/suno-explorer/assets/data.json (read-only) and
writes:
  tracks/<suno-id>.html   one page per track
  tracks/index.html       plain-link index of all tracks, A-Z
  static.css              direction-04 tokens lifted from index.html + static rules
Also inserts a plain-HTML link to /tracks/ into index.html (nothing else changed).

Track pages mirror the JS detail view (openSong in index.html) field for field:
title, cover, date/duration/visibility, model/origin/status/clip-id/same-title,
Drive preview iframe + Drive file/video links, cover note, style prompt, lyrics,
all same-title takes (oldest first, each linking to its own static page),
linked Drive lyric sheet summary, YouTube matches, Suno/MP3/MP4 action links.
No content is altered: all text is copied verbatim from data.json, HTML-escaped.
"""
import json, re, html, os, sys
from datetime import datetime, timezone
from collections import defaultdict

SRC = os.path.expanduser('~/workspace/vercel-apps/suno-explorer')
DATA = os.path.join(SRC, 'assets', 'data.json')
INDEX = os.path.join(SRC, 'index.html')

def esc(s):
    return html.escape('' if s is None else str(s), quote=True)

def fmt_dur(sec):
    if sec is None:
        return '—'
    sec = round(sec)
    return f"{sec // 60}:{sec % 60:02d}"

def fmt_date(iso):
    if not iso:
        return '—'
    d = datetime.fromisoformat(iso.replace('Z', '+00:00'))
    return d.strftime('%b ') + str(d.day) + d.strftime(', %Y')

ORIGIN = {'cover': 'Cover', 'remaster': 'Remaster', 'extension': 'Extension', 'upload': 'Upload'}
def origin_label(o):
    return ORIGIN.get(o, 'Plain generation')

def drive_preview(fid):
    return f'https://drive.google.com/file/d/{fid}/preview'

def drive_file(fid):
    return f'https://drive.google.com/file/d/{fid}/view'

def yt_url(yid):
    return f'https://www.youtube.com/watch?v={yid}'

def strip_fences(body):
    return '\n'.join(ln for ln in body.split('\n') if not re.match(r'^\s*```', ln)).strip('\n')

def lyric_snippet(lyric_text):
    """First 5 non-empty lines of the sheet's lyric section, like the JS card."""
    lines = strip_fences(lyric_text).split('\n')
    start = 0
    for i, ln in enumerate(lines):
        if re.match(r'^##\s+(Full Lyrical Text|Lyrics)\s*$', ln.strip()) or ln.strip() in ('Full Lyrical Text', 'Lyrics'):
            start = i + 1
            break
    non_empty = [x for x in lines[start:] if x.strip()]
    return '\n'.join(non_empty[:5]), len(non_empty) - 5

STATIC_CSS_RULES = """
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--font-mono);line-height:1.55;overflow-x:hidden}
a{color:var(--acc)}
a:hover{color:var(--ink)}
.wrap{max-width:980px;margin:0 auto;padding:28px 20px 72px;position:relative;z-index:1}
.scanlines{position:fixed;inset:0;z-index:58;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.030) 0 1px,transparent 1px 3px);opacity:.55}
.pulse{position:fixed;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse 90% 55% at 50% -5%,var(--acc),transparent 70%),radial-gradient(ellipse 70% 45% at 85% 105%,var(--magenta),transparent 70%);animation:breathe 11s ease-in-out infinite alternate}
@keyframes breathe{from{opacity:.028}to{opacity:.075}}
.glyphstrip{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;font-size:13px;line-height:1.45;opacity:.16}
.glyphstrip span{position:absolute;white-space:pre;text-shadow:0 0 6px currentColor}
.kicker{font-size:13px;color:var(--acc);font-weight:600;letter-spacing:.14em;text-transform:uppercase}
h1{font-family:var(--font-display);font-weight:400;text-transform:uppercase;font-size:clamp(30px,4vw,44px);line-height:.95;margin:6px 0 10px;text-shadow:2px 0 0 rgba(255,0,200,.22),-2px 0 0 rgba(0,229,208,.22)}
h2{font-family:var(--font-display);font-weight:400;text-transform:uppercase;font-size:24px;color:var(--acc);margin:26px 0 8px}
h3{font-size:13px;margin:26px 0 6px;text-transform:uppercase;letter-spacing:.18em;color:var(--dim);font-weight:600}
.lede{color:var(--dim);font-size:14px;max-width:72ch}
.pill{display:inline-block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;border:1px solid var(--line);padding:2px 9px;color:var(--dim);margin:0 6px 6px 0}
.meta{color:var(--dim);font-size:13px}
.small{font-size:13px}
.muted{color:var(--dim)}
.back{display:inline-block;background:var(--surface);border:1px solid var(--line);padding:6px 12px;font-size:13px;color:var(--ink);text-decoration:none;margin-bottom:14px}
.back:hover{border-color:var(--acc)}
dl.kv{display:grid;grid-template-columns:150px 1fr;gap:6px 14px;margin:16px 0;font-size:14px}
dl.kv dt{color:var(--dim);text-transform:uppercase;font-size:12px;letter-spacing:.1em}
dl.kv dd{margin:0;overflow-wrap:anywhere}
pre{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--surface);border:1px solid var(--line);padding:14px;font-size:14px;line-height:1.6;overflow-x:auto}
code{font-family:var(--font-mono);font-size:.88em}
img.cover{max-width:320px;width:100%;display:block;margin:12px 0;border:1px solid var(--line)}
ul.tracks{list-style:none;padding:0;margin:14px 0}
ul.tracks li{border-bottom:1px solid var(--line);padding:8px 2px;overflow-wrap:anywhere}
ul.tracks li a{font-weight:700}
.take{border:1px solid var(--line);padding:10px 12px;margin:8px 0;font-size:13.5px}
.take .tid{color:var(--dim);font-size:12px}
.take-links{margin-top:6px;display:flex;gap:14px;flex-wrap:wrap}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:24px}
.actions a{border:1px solid var(--line);background:var(--surface);padding:8px 14px;text-decoration:none;font-weight:700;font-size:13.5px}
.actions a:hover{border-color:var(--acc)}
.alpha{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0;font-size:13px}
footer{border-top:1px solid var(--line);padding:16px 0;color:var(--dim);font-size:13px;margin-top:40px}
:root[data-theme="light"] .glyphstrip{opacity:.10}
:root[data-theme="light"] .scanlines{opacity:.35}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
"""

GLYPH_STRIP = ('<div class="glyphstrip" aria-hidden="true">'
    '<span style="left:3%;top:12%;color:var(--green)">0 1 \u00c6 &amp;</span>'
    '<span style="right:4%;top:22%;color:var(--magenta)">{ ? } \u00d8 \u00df</span>'
    '<span style="left:6%;top:64%;color:var(--cyan)">\u00a3 0 1 \u00c6</span>'
    '<span style="right:5%;top:74%;color:var(--green)">&amp; { } ?</span>'
    '<span style="left:2%;bottom:4%;color:var(--magenta)">01 \u00c6 &amp;</span>'
    '<span style="right:3%;bottom:6%;color:var(--cyan)">\u00d8 \u00df \u00a3 1</span></div>')

def shell(title, body_html, kicker='ozmos \u00b7 suno catalog'):
    return ('<!doctype html>\n<html lang="en">\n<head>\n'
        '<script>(function(){var t="dark";try{var s=window.localStorage.getItem("casuconsulto-theme");if(s==="light"||s==="dark")t=s;}catch(e){}document.documentElement.setAttribute("data-theme",t);})();</script>\n'
        '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        f'<title>{esc(title)} \u2014 suno explorer</title>\n<link rel="stylesheet" href="/static.css">\n<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">\n</head>\n<body>\n'
        '<div class="pulse" aria-hidden="true"></div>\n<div class="scanlines" aria-hidden="true"></div>\n'
        + GLYPH_STRIP +
        '\n<div class="wrap">\n<header>\n'
        f'<p class="kicker">{esc(kicker)}</p>\n'
        '<p class="small"><a href="/">suno explorer</a> \u00b7 <a href="/tracks/">all tracks \u2014 plain index</a></p>\n</header>\n<main>\n'
        + body_html +
        '\n</main>\n<footer>static page \u2014 same catalog data as the javascript explorer, readable with javascript off. search, filters and the live player need javascript; every link above is a plain link.</footer>\n</div>\n</body>\n</html>\n')

def track_page(s, sibs, matches, lyrics_by_id, yt_by_suno):
    t = s['title'] or '(untitled)'
    h = ['<p><a class="back" href="/tracks/">&larr; all tracks</a></p>']
    h.append(f"<h1>{esc(t)}{' \u2665' if s.get('liked') else ''}</h1>")
    vis = 'published' if s.get('visibility') == 'public' else 'unpublished \u2014 never posted publicly; this link is the way in'
    h.append(f"<p class=\"small muted\">{esc(fmt_date(s.get('created_at')))} \u00b7 {fmt_dur(s.get('duration'))} \u00b7 {esc(vis)}</p>")
    if s.get('cover_image_url'):
        h.append(f"<img class=\"cover\" src=\"{esc(s['cover_image_url'])}\" alt=\"Cover art for {esc(t)}\">")
    h.append('<dl class="kv">'
        f"<dt>Model</dt><dd>{esc(s.get('model') or '\u2014')}</dd>"
        f"<dt>Origin</dt><dd>{esc(origin_label(s.get('origin')))}</dd>"
        f"<dt>Visibility</dt><dd>{'Published on Suno' if s.get('visibility') == 'public' else 'Unpublished \u2014 opens with the direct link'}</dd>"
        f"<dt>Status</dt><dd>{esc(s.get('status') or '\u2014')}</dd>"
        f"<dt>Clip ID</dt><dd><code>{esc(s['id'])}</code></dd>"
        f"<dt>Same title</dt><dd>{len(sibs)} clip{'s' if len(sibs) != 1 else ''} share this title</dd></dl>")
    if s.get('drive_audio'):
        h.append('<h3>Listen</h3>')
        h.append(f"<iframe src=\"{esc(drive_preview(s['drive_audio']))}\" style=\"width:100%;height:90px;border:0\" allow=\"autoplay\" title=\"Listen: {esc(t)}\"></iframe>")
        p = (f"<p class=\"small muted\" style=\"margin-top:4px\">Local copy \u2014 plays here with no Suno app. "
             f"<a href=\"{esc(drive_file(s['drive_audio']))}\" target=\"_blank\" rel=\"noopener\">Open the file on Drive \u2197</a>")
        if s.get('drive_video'):
            p += f" \u00b7 <a href=\"{esc(drive_file(s['drive_video']))}\" target=\"_blank\" rel=\"noopener\">Video copy on Drive \u2197</a>"
        p += '</p>'
        h.append(p)
    if s.get('origin') == 'cover':
        h.append('<p class="small muted" style="margin-top:12px">Suno tags this clip as a cover but never returns which source clip it was made from \u2014 no source clip id or reference audio id exists anywhere in the retrieved metadata.</p>')
    if s.get('style'):
        h.append(f"<h3>Style prompt</h3><pre>{esc(s['style'])}</pre>")
    if s.get('lyrics'):
        h.append(f"<h3>Lyrics</h3><pre>{esc(s['lyrics'])}</pre>")
    if len(sibs) > 1:
        h.append(f"<h3>All takes with this title ({len(sibs)})</h3>")
        for i, sib in enumerate(sibs):
            yts = yt_by_suno.get(sib['id'], [])
            links = [f"<a href=\"{esc(sib['song_url'])}\" target=\"_blank\" rel=\"noopener\">Suno \u2197</a>"]
            links += [f"<a href=\"{esc(yt_url(v['yt_id']))}\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--pink)\">\u25b6 YouTube</a>" for v in yts]
            links.append(f"<a href=\"https://cdn1.suno.ai/{esc(sib['id'])}.mp3\" target=\"_blank\" rel=\"noopener\">MP3</a>")
            links.append(f"<a href=\"https://cdn1.suno.ai/{esc(sib['id'])}.mp4\" target=\"_blank\" rel=\"noopener\">MP4</a>")
            if sib.get('drive_audio'):
                links.append(f"<a href=\"{esc(drive_file(sib['drive_audio']))}\" target=\"_blank\" rel=\"noopener\">Drive \u2197</a>")
            if sib['id'] != s['id']:
                links.append(f"<a href=\"/tracks/{esc(sib['id'])}.html\">Details \u2192</a>")
            h.append('<div class="take"><div><strong>Take %d</strong>%s%s%s \u00b7 %s \u00b7 %s \u00b7 %s<br>'
                     '<span class="tid">Clip ID <code>%s</code></span></div><div class="take-links">%s</div></div>' % (
                i + 1,
                ' \u00b7 <em>viewing</em>' if sib['id'] == s['id'] else '',
                ' \u2665 liked' if sib.get('liked') else '',
                ' \u00b7 unpublished' if sib.get('visibility') != 'public' else '',
                esc(fmt_date(sib.get('created_at'))), esc(sib.get('model') or 'no model'), fmt_dur(sib.get('duration')),
                esc(sib['id']), ''.join(links)))
    ms = matches.get(s['id'], [])
    if ms:
        h.append(f"<h3>Linked Drive lyric{'s' if len(ms) > 1 else ''}</h3>")
        for m in ms:
            lyr = lyrics_by_id.get(m['drive_source_id'])
            if not lyr:
                h.append(f"<p class=\"small\"><strong>{esc(m['drive_title'])}</strong> <span class=\"muted\">\u00b7 matched by {esc(m['method'])} ({esc(m['verdict'])})</span></p>")
                continue
            snip, more = lyric_snippet(lyr.get('lyric_text') or '')
            h.append('<div class="take"><h3 style="margin:0">From the Drive lyric sheet</h3>'
                     f"<p class=\"small\" style=\"margin-top:4px\"><strong>{esc(lyr['title'])}</strong> <span class=\"muted\">\u00b7 {esc(lyr['collection'])}"
                     + (f" \u00b7 track {esc(lyr['track_number'])}" if lyr.get('track_number') else '')
                     + f" \u00b7 matched by {esc(m['method'])} ({esc(m['verdict'])})</span></p>")
            if snip:
                h.append(f"<pre>{esc(snip)}</pre>")
                if more > 0:
                    h.append(f"<p class=\"small muted\" style=\"margin-top:6px\">\u2026and {more} more line{'s' if more != 1 else ''} in the full sheet (see the Drive Lyrics tab in the javascript explorer)</p>")
            h.append('</div>')
    yts = yt_by_suno.get(s['id'], [])
    if yts:
        h.append('<h3>On YouTube</h3>')
        for v in yts:
            h.append(f"<p class=\"small\"><span style=\"color:var(--pink)\">\u25b6</span> <a href=\"{esc(yt_url(v['yt_id']))}\" target=\"_blank\" rel=\"noopener\">{esc(v['yt_title'])} \u2197</a> <span class=\"muted\">({fmt_dur(v['yt_duration'])} video)</span></p>")
    actions = [f"<a href=\"{esc(s['song_url'])}\" target=\"_blank\" rel=\"noopener\">Open on Suno \u2197</a>"]
    if s.get('drive_audio'):
        actions.append(f"<a href=\"{esc(drive_file(s['drive_audio']))}\" target=\"_blank\" rel=\"noopener\">Listen copy on Drive \u2197</a>")
    if yts:
        actions.append(f"<a href=\"{esc(yt_url(yts[0]['yt_id']))}\" target=\"_blank\" rel=\"noopener\" style=\"background:var(--pink);color:#fff\">\u25b6 Watch on YouTube \u2197</a>")
    actions.append(f"<a href=\"https://cdn1.suno.ai/{esc(s['id'])}.mp4\" target=\"_blank\" rel=\"noopener\">Lyric video (.mp4) \u2197</a>")
    actions.append(f"<a href=\"https://cdn1.suno.ai/{esc(s['id'])}.mp3\" target=\"_blank\" rel=\"noopener\">Audio (.mp3) \u2197</a>")
    h.append('<div class="actions">' + ''.join(actions) + '</div>')
    return shell(t, '\n'.join(h))

def main():
    with open(DATA) as f:
        d = json.load(f)
    songs = d['songs']
    by_title = defaultdict(list)
    for s in songs:
        by_title[(s.get('title') or '').lower()].append(s)
    for v in by_title.values():
        v.sort(key=lambda x: x.get('created_at') or '')
    matches = defaultdict(list)
    for m in d.get('matches', []):
        matches[m['suno_id']].append(m)
    lyrics_by_id = {l['source_file_drive_id']: l for l in d.get('drive_lyrics', [])}
    yt_by_suno = defaultdict(list)
    for v in d.get('youtube_matched', []):
        yt_by_suno[v['suno_id']].append(v)

    # static.css: :root tokens lifted verbatim from index.html + static rules
    with open(INDEX) as f:
        idx = f.read()
    style = re.search(r'<style>(.*?)</style>', idx, re.S).group(1)
    roots = re.findall(r':root(?:\[data-theme="light"\])?\s*\{[^}]*\}', style)
    css = '/* static no-JS pages \u2014 direction 04 tokens lifted verbatim from index.html */\n' + '\n'.join(roots) + STATIC_CSS_RULES
    with open(os.path.join(SRC, 'static.css'), 'w') as f:
        f.write(css)

    outdir = os.path.join(SRC, 'tracks')
    os.makedirs(outdir, exist_ok=True)
    n_drive = n_lyr = 0
    for s in songs:
        with open(os.path.join(outdir, s['id'] + '.html'), 'w') as f:
            f.write(track_page(s, by_title[(s.get('title') or '').lower()], matches, lyrics_by_id, yt_by_suno))
        if s.get('drive_audio'):
            n_drive += 1
        if s.get('lyrics'):
            n_lyr += 1

    # plain-link index, A-Z
    ordered = sorted(songs, key=lambda x: (x.get('title') or '').lower())
    groups = defaultdict(list)
    for s in ordered:
        ch = (s.get('title') or '')[:1].upper()
        groups[ch if ch.isalpha() else '#'].append(s)
    letters = sorted(groups, key=lambda c: (c == '#', c))
    h = ['<h1>All tracks</h1>',
         f"<p class=\"lede\">{len(songs):,} tracks in the full catalog \u2014 {sum(1 for s in songs if s.get('visibility') == 'public')} published, "
         f"{n_drive} with a Drive listen copy, {len(yt_by_suno)} on YouTube. Every row is a plain link to that track\u2019s own static page.</p>",
         '<p class="alpha">' + ' '.join(f"<a href=\"#{esc(ch.lower())}\">{esc(ch)}</a>" for ch in letters) + '</p>']
    for ch in letters:
        h.append(f"<h2 id=\"{esc(ch.lower())}\">{esc(ch)} \u2014 {len(groups[ch])}</h2><ul class=\"tracks\">")
        for s in groups[ch]:
            meta = [fmt_date(s.get('created_at')), fmt_dur(s.get('duration')), s.get('model') or 'no model',
                    'published' if s.get('visibility') == 'public' else 'unpublished']
            if s.get('drive_audio'):
                meta.append('\u25b6 drive')
            if s['id'] in yt_by_suno:
                meta.append('\u25b6 youtube')
            h.append(f"<li><a href=\"/tracks/{esc(s['id'])}.html\">{esc(s.get('title') or '(untitled)')}</a> "
                     f"<span class=\"meta\">\u00b7 {' \u00b7 '.join(esc(x) for x in meta)}</span></li>")
        h.append('</ul>')
    with open(os.path.join(outdir, 'index.html'), 'w') as f:
        f.write(shell('all tracks', '\n'.join(h)))

    # minimal index.html edit: plain link to /tracks/ (nothing else touched)
    # idempotent: insert once, then UPDATE the count on re-runs (a re-run
    # must not duplicate the paragraph, but must not leave a stale count)
    link_text = f'browse all {len(songs):,} tracks'
    if 'no javascript?' in idx:
        idx2, n = re.subn(r'browse all [\d,]+ tracks', link_text, idx, count=1)
        if n == 0:
            print("index.html: /tracks/ link present but count pattern not found, left alone")
        elif idx2 != idx:
            with open(INDEX, 'w') as f:
                f.write(idx2)
            print(f"index.html: /tracks/ link count updated to {len(songs):,}")
        else:
            print(f"index.html: /tracks/ link already at {len(songs):,}, no change")
    else:
        anchor = '    <div class="kpis" aria-label="Catalog totals">'
        assert idx.count(anchor) == 1, 'kpis anchor not unique'
        insert = (f'    <p class="small" style="margin-top:12px">no javascript? <a href="/tracks/">browse all {len(songs):,} tracks \u2014 plain index</a> '
                  '\u00b7 every track also has its own static page.</p>\n')
        idx2 = idx.replace(anchor, insert + anchor)
        with open(INDEX, 'w') as f:
            f.write(idx2)

    print(f"tracks: {len(songs)} pages, {n_drive} with drive audio, {n_lyr} with lyrics")
    print(f"index groups: {len(letters)} letters, total links {sum(len(v) for v in groups.values())}")

if __name__ == '__main__':
    main()
