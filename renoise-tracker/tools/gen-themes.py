#!/usr/bin/env python3
"""Generate renoise-tracker/themes.css from tools/palettes.json.

Shared palette token system: each palette is ONE color scheme (bg, text,
accent hues) and the generator derives every CSS token Trackist needs, so
palettes are never hand-made per theme — a theme just picks which palette
is its default, and the palette picker offers the whole shared library
for every theme except hub (hub's palette IS the site language).

Token derivation (same idea as the hardchats generator):
  pane/pane2/surface/selected step toward the foreground from the
  background; border steps further; dim is the foreground dimmed toward
  the background; beat/bar highlights are the foreground at low alpha;
  the playing-row highlight is the accent at 0.28 alpha.

Readability rule, enforced here: --text-main vs background >= 4.5:1,
every pattern-grid column color (note/inst/vol/pan/fx/fx2) vs background
>= 3.0:1, --text-dim >= 3.0:1. A column color that fails is mixed toward
the foreground until it passes (hue kept, luminance fixed); the
adjustment is printed so a human can see a palette was rescued.
A palette whose main text fails 4.5:1 aborts the generation.

Output order matters: theme-default rules first, palette rules after,
both at the same specificity (:root[data-theme] vs :root[data-palette]),
so a set data-palette always wins over the theme default. Hub has no
palette rules — its theme rule carries the site palette.
Regenerate, don't hand-edit themes.css:
  python3 tools/gen-themes.py
"""

import json
import math
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = json.loads((HERE / "palettes.json").read_text())
OUT = HERE.parent / "themes.css"

# Hub palette: the site language, read from projects-hub/assets/site.css
# (warm off-white ink, gold amber, hot magenta, teal cyan on true black).
HUB = {
    "bg": "#050505", "text": "#eceade", "accent": "#e8a020",
    "green": "#00ff66", "amber": "#e8a020", "pink": "#ff00c8",
    "cyan": "#00e5d0", "red": "#ff2a00",
}


def hx(s):
    s = s.lstrip("#")
    return tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))


def to_hex(rgb):
    return "#%02x%02x%02x" % tuple(max(0, min(255, round(c))) for c in rgb)


def mix(a, b, t):
    """a -> b by t (0 = a, 1 = b)."""
    ra, ga, ba = hx(a)
    rb, gb, bb = hx(b)
    return to_hex((ra + (rb - ra) * t, ga + (gb - ga) * t, ba + (bb - ba) * t))


def lum(hexcol):
    def f(c):
        c = c / 255.0
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = hx(hexcol)
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def contrast(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def rgba(hexcol, alpha):
    r, g, b = hx(hexcol)
    return f"rgba({r}, {g}, {b}, {alpha})"


def best_on(color):
    """Black or white, whichever reads better on `color`."""
    return "#000000" if contrast(color, "#000000") >= contrast(color, "#ffffff") else "#ffffff"


def ensure_ratio(color, bg, floor, text):
    """Mix `color` toward `text` until it contrasts >= floor vs bg."""
    adj = 0
    while contrast(color, bg) < floor and adj < 10:
        color = mix(color, text, 0.25)
        adj += 1
    return color, adj


def tokens(p):
    bg, text = p["bg"], p["text"]
    accent = p.get("accent", p["amber"])
    note = p.get("note", text)
    inst = p.get("inst", p["cyan"])
    vol = p.get("vol", p["green"])
    pan = p.get("pan", p["amber"])
    fx = p.get("fx", p["red"])
    fx2 = p.get("fx2", p["pink"])
    fixes = {}
    for name, col in (("note", note), ("inst", inst), ("vol", vol),
                      ("pan", pan), ("fx", fx), ("fx2", fx2)):
        col, adj = ensure_ratio(col, bg, 3.0, text)
        if adj:
            fixes[name] = (col, adj)
    note, inst, vol, pan, fx, fx2 = (
        fixes.get("note", (note, 0))[0], fixes.get("inst", (inst, 0))[0],
        fixes.get("vol", (vol, 0))[0], fixes.get("pan", (pan, 0))[0],
        fixes.get("fx", (fx, 0))[0], fixes.get("fx2", (fx2, 0))[0])
    dim = mix(text, bg, 0.45)
    dim, dadj = ensure_ratio(dim, bg, 3.0, text)
    if dadj:
        fixes["dim"] = (dim, dadj)
    bright = "#ffffff" if lum(bg) < 0.5 else "#101010"
    return {
        "--bg-dark": bg,
        "--bg-panel": mix(bg, text, 0.07),
        "--bg-panel-dark": mix(bg, text, 0.04),
        "--bg-surface": mix(bg, text, 0.10),
        "--bg-selected": mix(bg, text, 0.18),
        "--bg-cursor": accent,
        "--text-main": text,
        "--text-dim": dim,
        "--text-bright": bright,
        "--border-color": mix(bg, text, 0.22),
        "--accent-amber": accent,
        "--accent-green": p["green"],
        "--accent-cyan": p["cyan"],
        "--accent-red": p["red"],
        "--accent-pink": p["pink"],
        "--note-color": note,
        "--inst-color": inst,
        "--vol-color": vol,
        "--pan-color": pan,
        "--fx-color": fx,
        "--fx2-color": fx2,
        "--highlight-beat": rgba(text, 0.05),
        "--highlight-bar": rgba(text, 0.10),
        "--highlight-play": rgba(accent, 0.28),
        "--on-accent": best_on(accent),
        "--on-cursor": best_on(accent),
    }, fixes


def rule(selector, toks, comment=None):
    lines = []
    if comment:
        lines.append(f"/* {comment} */")
    lines.append(f"{selector} {{")
    for k, v in toks.items():
        lines.append(f"  {k}: {v};")
    lines.append("}")
    return "\n".join(lines)


def main():
    pals = {p["slug"]: p for p in DATA["palettes"]}
    problems = []
    report = []
    for p in DATA["palettes"]:
        tc = contrast(p["text"], p["bg"])
        if tc < 4.5:
            problems.append(f"{p['slug']}: text {tc:.2f} < 4.5")
    if problems:
        print("REFUSED — main text below 4.5:1:")
        for p in problems:
            print("  " + p)
        sys.exit(1)

    out = []
    out.append("/* trackist themes — GENERATED by tools/gen-themes.py from")
    out.append("   tools/palettes.json. regenerate, don't hand-edit.")
    out.append("   shared palette token system: one palette = one color scheme,")
    out.append("   every theme draws from the same library. theme-default rules")
    out.append("   come first, palette rules after (same specificity), so a set")
    out.append("   data-palette always wins over the theme default. hub has no")
    out.append("   palette rules: its palette IS the site language. */")
    out.append("")

    renoise = pals["renoise"]
    toks, _ = tokens(renoise)
    out.append(rule(":root", toks, "base (no theme set yet) = renoise, the default"))
    out.append("")

    # theme defaults
    for theme, slug in DATA["theme_defaults"].items():
        if slug is None:
            toks, _ = tokens(HUB)
            out.append(rule(f':root[data-theme="{theme}"]', toks,
                            f"{theme}: site language, no palettes"))
        else:
            toks, _ = tokens(pals[slug])
            out.append(rule(f':root[data-theme="{theme}"]', toks,
                            f"{theme}: default palette {slug}"))
        out.append("")

    # palette rules (after theme rules, so they win)
    for p in DATA["palettes"]:
        toks, fixes = tokens(p)
        note = f"{p['label']} ({p['group']})"
        if fixes:
            note += " — readability fixes: " + ", ".join(
                f"{k} -> {v[0]} ({v[1]} steps)" for k, v in fixes.items())
        out.append(rule(f':root[data-palette="{p["slug"]}"]', toks, note))
        out.append("")
        report.append((p["slug"], p["bg"], p["text"],
                       contrast(p["text"], p["bg"]),
                       contrast(toks["--text-dim"], p["bg"]),
                       contrast(toks["--note-color"], p["bg"]),
                       contrast(toks["--inst-color"], p["bg"]),
                       contrast(toks["--vol-color"], p["bg"]),
                       contrast(toks["--pan-color"], p["bg"]),
                       contrast(toks["--fx-color"], p["bg"]),
                       fixes))

    OUT.write_text("\n".join(out))
    print(f"wrote {OUT} — {len(DATA['palettes'])} palettes")
    print(f"{'palette':<22} {'text':>5} {'dim':>5} {'note':>5} {'inst':>5} {'vol':>5} {'pan':>5} {'fx':>5}")
    for slug, bg, text, tc, dc, nc, ic, vc, pc, fc, fixes in report:
        flag = "  FIXED: " + ", ".join(fixes) if fixes else ""
        print(f"{slug:<22} {tc:5.2f} {dc:5.2f} {nc:5.2f} {ic:5.2f} {vc:5.2f} {pc:5.2f} {fc:5.2f}{flag}")


if __name__ == "__main__":
    main()
