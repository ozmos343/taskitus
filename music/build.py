#!/usr/bin/env python3
"""Build the music explorer static site from the SoundCloud downloads manifest.
626 downloaded tracks, 28 accounts. Description-free by design: only manifest
fields are used. Run from anywhere; writes into ~/workspace/vercel-apps/music/.
"""
import html
import json
import os
import urllib.parse
from collections import OrderedDict

HOME = os.path.expanduser("~")
SRC = os.path.join(HOME, "workspace/vercel-apps/music")
MANIFEST = os.path.join(HOME, "workspace/incoming/soundcloud-downloads-manifest-2026-11-27.json")
SITE = "https://music.casuconsulto.click"

with open(MANIFEST) as f:
    raw = json.load(f)

tracks = [t for t in raw if t.get("status") == "downloaded"]
assert len(tracks) == 626, len(tracks)
accounts = sorted({t["account"] for t in tracks})
assert len(accounts) == 28, len(accounts)

def esc(s):
    return html.escape(str(s), quote=True)

def dur(ms):
    s = int(round(ms / 1000.0))
    return f"{s // 60}:{s % 60:02d}"

def audio_url(t):
    fn = os.path.basename(t["local_path"])
    return "https://audio.casuconsulto.click/" + urllib.parse.quote(t["account"]) + "/" + urllib.parse.quote(fn)

def slug(t):
    return str(t["sc_id"])

CSS = """*{box-sizing:border-box}
body{background:#050505;color:#d8ffe9;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;margin:0;padding:0 16px 64px;line-height:1.5}
a{color:#00e5d0;text-decoration:none}
a:hover{color:#00ff66;text-decoration:underline}
h1{color:#00ff66;font-size:clamp(28px,6vw,56px);margin:24px 0 4px;letter-spacing:.04em}
h2{color:#ff00c8;font-size:20px;margin:32px 0 8px;border-bottom:1px solid #222;padding-bottom:4px}
h2 .count{color:#00e5d0;font-size:14px}
.sub{color:#9aa79f}
.accent{color:#ff00c8}
.cyan{color:#00e5d0}
.green{color:#00ff66}
header{border-bottom:1px dashed #333;padding-bottom:16px}
.progress{margin-top:12px;color:#00e5d0}
#filter{width:100%;max-width:560px;background:#0a0a0a;color:#d8ffe9;border:1px solid #00e5d0;padding:10px 12px;font:inherit;margin-top:16px}
#filter:focus{outline:2px solid #00ff66}
ul.tracks{list-style:none;margin:0;padding:0}
ul.tracks li{padding:5px 0;border-bottom:1px solid #111}
ul.tracks li .dur{color:#9aa79f}
ul.tracks li a.t{color:#d8ffe9}
ul.tracks li a.t:hover{color:#00ff66}
.account-head{margin:28px 0 6px}
.back{margin-top:20px;display:inline-block}
audio{width:100%;max-width:640px;margin:16px 0}
.meta{color:#9aa79f}
.meta b{color:#d8ffe9}
textarea{width:100%;max-width:640px;min-height:110px;background:#0a0a0a;color:#d8ffe9;border:1px solid #333;padding:10px;font:inherit;display:block;margin:8px 0}
textarea:focus{outline:2px solid #00ff66}
button{background:#00ff66;color:#050505;border:0;padding:10px 18px;font:inherit;font-weight:700;cursor:pointer}
button:hover{background:#00e5d0}
button.ghost{background:transparent;color:#ff00c8;border:1px solid #ff00c8}
#saved-desc{white-space:pre-wrap;border-left:3px solid #00ff66;padding:8px 12px;margin:12px 0;max-width:640px}
#saved-notes{white-space:pre-wrap;border-left:3px solid #00e5d0;padding:8px 12px;margin:12px 0;max-width:640px}
#status{color:#ff00c8;min-height:1.2em}
footer{margin-top:48px;border-top:1px dashed #333;padding-top:12px;color:#9aa79f}
"""

# ---- shared head -------------------------------------------------------
def head(title, desc, url, og_img_alt):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}" />
<meta property="og:type" content="website" />
<meta property="og:url" content="{esc(url)}" />
<meta property="og:site_name" content="music — oz's real music" />
<meta property="og:title" content="{esc(title)}" />
<meta property="og:description" content="{esc(desc)}" />
<meta property="og:image" content="https://music.casuconsulto.click/assets/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="{esc(og_img_alt)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="{esc(title)}" />
<meta name="twitter:description" content="{esc(desc)}" />
<meta name="twitter:image" content="https://music.casuconsulto.click/assets/og-image.png" />
<link rel="stylesheet" href="/assets/style.css" />
<link rel="icon" href="data:," />
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
</head>
"""

# ---- data.json ---------------------------------------------------------
data = []
for t in tracks:
    data.append({
        "account": t["account"],
        "sc_id": t["sc_id"],
        "title": t["title"],
        "slug": slug(t),
        "duration_ms": t["duration_ms"],
        "size_bytes": t["size_bytes"],
        "audio_url": audio_url(t),
        "permalink_url": t["permalink_url"],
    })
with open(os.path.join(SRC, "data.json"), "w") as f:
    json.dump(data, f, indent=1)
    f.write("\n")

# _ids.js for the notes API validation
ids = sorted(t["sc_id"] for t in tracks)
with open(os.path.join(SRC, "api/music/_ids.js"), "w") as f:
    f.write("// known track ids (generated from the downloads manifest, 626).\n")
    f.write("module.exports = new Set(" + json.dumps(ids) + ");\n")

# ---- css ---------------------------------------------------------------
with open(os.path.join(SRC, "assets/style.css"), "w") as f:
    f.write(CSS)

# ---- index -------------------------------------------------------------
by_acct = OrderedDict()
for a in accounts:
    by_acct[a] = [t for t in tracks if t["account"] == a]

sections = []
for a in accounts:
    items = "\n".join(
        f'<li data-title="{esc(t["title"].lower())}"><a class="t" href="/track/{t["sc_id"]}/">{esc(t["title"])}</a> <span class="dur">[{dur(t["duration_ms"])}]</span></li>'
        for t in by_acct[a]
    )
    sections.append(
        f'<section class="account" data-account="{esc(a)}">\n'
        f'<h2 id="{esc(a)}">{esc(a)} <span class="count">({len(by_acct[a])} tracks)</span></h2>\n'
        f'<ul class="tracks">\n{items}\n</ul>\n</section>'
    )

index_desc = "music — every track oz actually made, one at a time. 626 tracks across 28 SoundCloud accounts, with a player and a place for his own notes."
index_html = head(
    "music — every track oz actually made",
    index_desc,
    SITE + "/",
    "music — every track oz actually made, 626 tracks across 28 accounts",
) + f"""<body>
<header>
<h1>music<span class="accent">_</span></h1>
<p class="sub">every track oz actually made, one at a time.<br/>
626 tracks &middot; 28 accounts &middot; <span class="cyan">play it, read the notes, write your own</span></p>
<p class="progress" id="progress">descriptions written so far: &mdash;</p>
<input id="filter" type="search" placeholder="filter tracks / accounts &hellip;" aria-label="filter tracks" />
</header>
<main>
{''.join(sections)}
</main>
<footer>
<p>audio served from audio.casuconsulto.click &middot; track pages work with no javascript &middot; <a href="/data.json">data.json</a></p>
</footer>
<script>
(function(){{
  fetch('/api/music/counts').then(function(r){{return r.json();}}).then(function(c){{
    var el=document.getElementById('progress');
    if(c && typeof c.withDescription==='number')
      el.textContent='descriptions written so far: '+c.withDescription+' of '+c.total+'  |  tracks with working notes: '+c.withNotes;
  }}).catch(function(){{}});
  var f=document.getElementById('filter');
  f.addEventListener('input',function(){{
    var q=f.value.trim().toLowerCase();
    document.querySelectorAll('section.account').forEach(function(sec){{
      var hit=false;
      sec.querySelectorAll('li').forEach(function(li){{
        var show=!q || li.getAttribute('data-title').indexOf(q)>-1 || sec.getAttribute('data-account').indexOf(q)>-1;
        li.style.display=show?'':'none'; if(show) hit=true;
      }});
      sec.style.display=hit?'':'none';
    }});
  }});
}})();
</script>
</body>
</html>
"""
with open(os.path.join(SRC, "index.html"), "w") as f:
    f.write(index_html)

# ---- track pages -------------------------------------------------------
TRACK_JS = """
<script>
(function(){
  var scId = document.body.getAttribute('data-sc-id');
  var descEl = document.getElementById('saved-desc');
  var notesEl = document.getElementById('saved-notes');
  var descBox = document.getElementById('desc');
  var notesBox = document.getElementById('notes');
  var statusEl = document.getElementById('status');
  function load(){
    fetch('/api/music/notes?sc_id='+encodeURIComponent(scId)).then(function(r){return r.json();}).then(function(d){
      if(d.description){ descEl.textContent=d.description; descEl.style.display=''; }
      if(d.notes){ notesEl.textContent=d.notes; notesEl.style.display=''; }
      if(descBox && !descBox.value) descBox.value=d.description||'';
      if(notesBox && !notesBox.value) notesBox.value=d.notes||'';
    }).catch(function(){});
  }
  load();
  var saveBtn=document.getElementById('save');
  if(saveBtn) saveBtn.addEventListener('click',function(){
    statusEl.textContent='saving…';
    fetch('/api/music/notes',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({sc_id:scId,notes:notesBox.value,description:descBox.value})})
    .then(function(r){ return r.json(); })
    .then(function(d){
      if(!d) return;
      if(d.ok){ statusEl.textContent='saved.'; load(); }
      else statusEl.textContent='save failed: '+(d.error||'unknown');
    }).catch(function(){ statusEl.textContent='save failed (network).'; });
  });
})();
</script>
"""

for t in tracks:
    d = os.path.join(SRC, "track", str(t["sc_id"]))
    os.makedirs(d, exist_ok=True)
    title = t["title"]
    desc = f"{title} — by {t['account']} on SoundCloud. {dur(t['duration_ms'])}. Listen and read oz's notes."
    page = head(
        f"{title} — {t['account']} | music",
        desc,
        f"{SITE}/track/{t['sc_id']}/",
        f"{title} by {t['account']}",
    ) + f"""<body data-sc-id="{t['sc_id']}">
<a class="back" href="/">&larr; all tracks</a>
<h1>{esc(title)}</h1>
<p class="meta">account <b>{esc(t['account'])}</b> &middot; duration <b>{dur(t['duration_ms'])}</b> &middot; <a href="{esc(t['permalink_url'])}">soundcloud permalink</a></p>
<audio controls preload="none" src="{esc(audio_url(t))}"></audio>
<p class="meta"><a href="{esc(audio_url(t))}">download / open the mp3 directly</a></p>
<h2>description</h2>
<div id="saved-desc" style="display:none"></div>
<h2>working notes</h2>
<div id="saved-notes" style="display:none"></div>
<h2>write notes</h2>
<p class="sub">notes are working notes; description is the finished handwritten one. both start empty.</p>
<label for="desc">description</label>
<textarea id="desc" placeholder="finished description&hellip;"></textarea>
<label for="notes">working notes</label>
<textarea id="notes" placeholder="working notes&hellip;"></textarea>
<p><button id="save" type="button">save notes</button></p>
<p id="status" aria-live="polite"></p>
{TRACK_JS}
</body>
</html>
"""
    with open(os.path.join(d, "index.html"), "w") as f:
        f.write(page)

print(f"built: {len(tracks)} tracks, {len(accounts)} accounts")
print("files:", sum(len(fs) for _, _, fs in os.walk(SRC)))
