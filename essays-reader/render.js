// render.js — essays-reader: the page's own pure render functions
// (esc / inline / renderMarkdown / plainText), extracted verbatim
// from the Nov 27 2026 index.html template. build_static.js requires
// this module and renders the static HTML with it, so entry bodies
// stay byte-identical. These functions are NOT shipped in the output
// pages anymore (the pages are pre-rendered static HTML).
'use strict';

function esc(s) {
          return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
        }
        function inline(s) {
          var out = esc(s);
          out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
          out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, t, u) {
            return '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + t + "</a>";
          });
          out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
          out = out.replace(/__([^_]+)__/g, "<strong>$1</strong>");
          out = out.replace(/(^|[^*\w])\*([^*\n]+)\*/g, "$1<em>$2</em>");
          out = out.replace(/(^|[^_\w])_([^_\n]+)_/g, "$1<em>$2</em>");
          return out;
        }
        function isTableSep(line) {
          return /^\|?[\s:|-]+\|?$/.test(line) && line.indexOf("-") !== -1;
        }
        function splitRow(line) {
          var t = line.trim();
          if (t.charAt(0) === "|") t = t.slice(1);
          if (t.charAt(t.length - 1) === "|") t = t.slice(0, -1);
          return t.split("|").map(function (c) { return c.trim(); });
        }
        
function renderMarkdown(md) {
          var lines = md.replace(/\r\n/g, "\n").split("\n");
          var html = [];
          var i = 0;
          function startsBlock(line) {
            return /^\s*$/.test(line) || /^#{1,6}\s/.test(line) || /^>\s?/.test(line) ||
              /^\s*([-*+]|\d+\.)\s+/.test(line) || /^\|/.test(line.trim()) ||
              /^(\*\*\*|---|___)\s*$/.test(line.trim());
          }
          while (i < lines.length) {
            var line = lines[i];
            if (/^\s*$/.test(line)) { i++; continue; }

            var h = line.match(/^(#{1,6})\s+(.*)$/);
            if (h) {
              var lvl = h[1].length;
              html.push("<h" + lvl + ">" + inline(h[2].trim()) + "</h" + lvl + ">");
              i++; continue;
            }
            if (/^(\*\*\*|---|___)\s*$/.test(line.trim())) { html.push("<hr>"); i++; continue; }

            if (/^>\s?/.test(line)) {
              var quote = [];
              while (i < lines.length && /^>\s?/.test(lines[i])) {
                quote.push(lines[i].replace(/^>\s?/, ""));
                i++;
              }
              html.push("<blockquote>" + renderMarkdown(quote.join("\n")) + "</blockquote>");
              continue;
            }

            if (/^\|/.test(line.trim())) {
              var rows = [];
              while (i < lines.length) {
                if (/^\|/.test(lines[i].trim())) { rows.push(lines[i]); i++; }
                else if (/^\s*$/.test(lines[i]) && i + 1 < lines.length && /^\|/.test(lines[i + 1].trim())) { i++; }
                else break;
              }
              var bodyRows = rows.filter(function (r) { return !isTableSep(r); });
              if (bodyRows.length) {
                var head = splitRow(bodyRows[0]);
                var t = ['<div class="table-scroll"><table><thead><tr>'];
                head.forEach(function (c) { t.push("<th>" + inline(c) + "</th>"); });
                t.push("</tr></thead><tbody>");
                bodyRows.slice(1).forEach(function (r) {
                  t.push("<tr>");
                  splitRow(r).forEach(function (c) { t.push("<td>" + inline(c) + "</td>"); });
                  t.push("</tr>");
                });
                t.push("</tbody></table></div>");
                html.push(t.join(""));
              }
              continue;
            }

            var ul = line.match(/^\s*[-*+]\s+(.*)$/);
            var ol = line.match(/^\s*\d+\.\s+(.*)$/);
            if (ul || ol) {
              var ordered = !!ol;
              var items = [];
              while (i < lines.length) {
                var m = lines[i].match(ordered ? /^\s*\d+\.\s+(.*)$/ : /^\s*[-*+]\s+(.*)$/);
                if (!m) break;
                items.push(m[1]);
                i++;
              }
              var tag = ordered ? "ol" : "ul";
              html.push("<" + tag + ">" + items.map(function (it) { return "<li>" + inline(it) + "</li>"; }).join("") + "</" + tag + ">");
              continue;
            }

            var para = [line];
            i++;
            while (i < lines.length && !startsBlock(lines[i])) { para.push(lines[i]); i++; }
            html.push("<p>" + inline(para.join(" ")) + "</p>");
          }
          return html.join("\n");
        }

        
function plainText(md) {
          return md
            .replace(/^#{1,6}\s+/gm, "")
            .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
            .replace(/[*_`>]/g, "")
            .replace(/\|/g, " ")
            .replace(/\s+/g, " ")
            .trim();
        }
        
module.exports = { esc: esc, inline: inline, renderMarkdown: renderMarkdown, plainText: plainText };
