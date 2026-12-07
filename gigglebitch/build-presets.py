#!/usr/bin/env python3
"""build-presets.py — generate no-JS static pages for gigglebitch's 77 presets.

Reads BUILTIN_PRESETS out of index.html (the same object the tool loads
from) and writes static HTML under presets/ in this project dir:
  presets/index.html        — all 77 presets, name + layer count, sorted
  presets/<name>.html       — one page per preset with its exact .glitch
                              DSL text, byte-identical to the bundled data

The preset DSL text IS the content here: each preset is a named stack of
effect layers, and its page shows the exact text the tool unpacks — copy it
into the tool's DSL box or save it as <name>.glitch. Nothing is edited or
reformatted; the <pre> block holds the string verbatim, trailing newline
and all. Layer counts use the tool's own stepCount (non-empty, non-# lines).

The pages reuse index.html's <style> block verbatim (direction-04 tokens),
so the preset pages keep the site's design. No JavaScript is emitted at
all: no preset grid, no search filter — the index is plain links, readable
with JS off. The tool itself is untouched.

Run:  python3 build-presets.py
"""
import html
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent


def step_count(text):
    return sum(1 for line in re.split(r"\r?\n", text)
               if line.strip() and not line.strip().startswith("#"))


def page(title, style, body_html):
    return ("<!doctype html>\n<html lang=\"en\">\n<head>\n"
            "<meta charset=\"utf-8\" />\n"
            "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n"
            "<meta name=\"color-scheme\" content=\"light dark\" />\n"
            "<link rel=\"icon\" href=\"data:,\" />\n"
            "<link rel=\"apple-touch-icon\" href=\"/assets/apple-touch-icon.png\" />\n"
            f"<title>{html.escape(title)} — gigglebitch presets</title>\n"
            "<link rel=\"stylesheet\" href=\"/assets/shared/css/living-background.css\" />\n"
            "<link rel=\"stylesheet\" href=\"/assets/site.css\" />\n"
            f"{style}\n</head>\n<body>\n{body_html}\n</body>\n</html>\n")


def main():
    src = (HERE / "index.html").read_text()
    m = re.search(r"const BUILTIN_PRESETS = (\{.*?\});\n", src, re.S)
    presets = json.loads(m.group(1))
    names = sorted(presets)

    style_m = re.search(r"<style>[\s\S]*?</style>", src)
    style = style_m.group(0)
    extra = ("<style>\n"
             ".static-wrap{max-width:1100px;margin:0 auto;padding:1rem}\n"
             ".static-wrap .preset-grid a{display:block;text-decoration:none;"
             "color:var(--ink);background:var(--panel2);border:1px solid var(--line);"
             "border-radius:6px;padding:.45rem .6rem;font-family:ui-monospace,"
             "\"SF Mono\",Menlo,Consolas,monospace;font-size:.8rem}\n"
             ".static-wrap .preset-grid a:hover{border-color:var(--ink-dim)}\n"
             ".static-wrap .preset-grid a b{display:block;font-size:.84rem;"
             "white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n"
             ".static-wrap .preset-grid a span{color:var(--ink-dim);font-size:.72rem}\n"
             ".static-wrap pre{background:var(--panel);border:1px solid var(--line);"
             "border-radius:6px;padding:.8rem 1rem;overflow-x:auto;white-space:pre;"
             "font-size:.85rem;line-height:1.5}\n"
             ".static-wrap .hint{color:var(--ink-dim)}\n"
             "</style>\n")
    style = style + "\n" + extra

    out = HERE / "presets"
    out.mkdir(parents=True, exist_ok=True)

    topbar = ('<header class="topbar"><b>gigglebitch</b>'
              '<span class="hint">glitch layer composer</span>'
              '<a href="/">open the tool</a></header>\n')

    index_body = (
        topbar +
        '<main class="static-wrap">\n'
        "<h1>presets</h1>\n"
        "<p class=\"hint\">all 77 built-in presets. each one is a stack of effect "
        "layers in .glitch DSL — the exact text the tool unpacks when you load it. "
        "open a preset to read its stack, or copy the text into the tool's DSL box "
        "or save it as a .glitch file.</p>\n"
        '<div class="preset-grid">\n' +
        "\n".join(
            f'<a href="{n}.html"><b>{html.escape(n)}</b>'
            f"<span>{step_count(presets[n])} layers</span></a>"
            for n in names) +
        "\n</div>\n</main>\n"
        "<footer><p><span class=\"mono\">gigglebitch</span> — a layer composer over "
        "the gigglebitch engine's effects: the same 21 effects, 20 blend modes and "
        ".glitch format as the Python pipeline, re-implemented for the browser.</p></footer>\n")
    (out / "index.html").write_text(page("presets", style, index_body))

    for n in names:
        text = presets[n]
        body = (
            topbar +
            '<main class="static-wrap">\n'
            f'<p><a href="/presets/">← all presets</a></p>\n'
            f"<h1>{html.escape(n)}</h1>\n"
            f"<p class=\"hint\">{step_count(text)} layers · the exact .glitch text "
            "the tool loads for this preset — copy it into the tool's DSL box, or "
            f"save it as <code>{html.escape(n)}.glitch</code>.</p>\n"
            "<pre>" + html.escape(text) + "</pre>\n"
            "</main>\n")
        (out / (n + ".html")).write_text(page(n, style, body))

    print(f"wrote {len(names)} preset pages + index")


if __name__ == "__main__":
    main()
