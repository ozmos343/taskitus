// trackist appearance — theme / palette / font.
// copied model: hardchats app.js (data-theme / data-palette / data-font
// on <html>, localStorage persistence, palette picker only for themes
// that have palettes, font follows the theme).
//
// theme = a whole look (a reskin — chrome, borders, textures in
// style.css, colors in themes.css). palette = the color scheme inside
// it, drawn from ONE shared library (tools/palettes.json, 34 palettes)
// for every theme except hub — hub has none, its palette IS the site
// language. the font follows the theme: each theme has a preferred
// font, and picking a theme switches to it; a manual font pick after
// that sticks until the next theme change. palette choice persists
// PER THEME (trackistPalettes is a {theme: palette} map), so switching
// themes and back restores the palette you had on each.
//
// fonts: the 20 named nerd fonts (the brief says 21 but lists 20
// names — these are the 20). Symbols Nerd Font is fallback-only in
// fonts.css: it is @font-face'd and sits behind every font in the
// stacks, but there is deliberately no way to select it here.

const THEME_KEY = 'trackistTheme';
const FONT_KEY = 'trackistFont';
const PALETTES_KEY = 'trackistPalettes';

export const THEMES = [
  { slug: 'renoise', label: 'Renoise', font: 'gohu' },
  { slug: 'fasttracker2', label: 'FastTracker II', font: 'proggyclean' },
  { slug: 'impulse', label: 'Impulse Tracker', font: '3270' },
  { slug: 'protracker', label: 'ProTracker', font: 'bigblueterm' },
  { slug: 'milky', label: 'MilkyTracker / OpenMPT', font: 'mononoki' },
  { slug: 'lsdj', label: 'LSDJ', font: 'heavydata' },
  { slug: 'famitracker', label: 'FamiTracker', font: 'departuremono' },
  { slug: 'deflemask', label: 'DefleMask', font: 'hack' },
  { slug: 'sunvox', label: 'SunVox', font: 'monoid' },
  { slug: 'nanoloop', label: 'Nanoloop', font: 'gohu' },
  { slug: 'hub', label: 'Hub', font: 'gohu' },
];
// theme -> preferred font, documented here and in THEMES above:
// renoise -> gohu (current look), fasttracker2 -> proggyclean (tiny
// DOS font), impulse -> 3270 (IBM terminal), protracker -> bigblueterm
// (chunky VGA), milky -> mononoki (modern tracker mono), lsdj ->
// heavydata (pixel chunk), famitracker -> departuremono (clean pixel),
// deflemask -> hack, sunvox -> monoid, nanoloop -> gohu (minimal),
// hub -> gohu (site default).
export const THEME_FONTS = Object.fromEntries(THEMES.map((t) => [t.slug, t.font]));
const THEME_DEFAULT_PALETTE = {
  renoise: 'renoise', fasttracker2: 'tango-dark', impulse: 'tomorrow-night',
  protracker: 'amiga', milky: 'one-dark', lsdj: 'gameboy', famitracker: 'nes',
  deflemask: 'night-owl', sunvox: 'oxocarbon', nanoloop: 'p4-white', hub: null,
};

export const FONTS = [
  { slug: 'gohu', label: 'GohuFont' },
  { slug: '3270', label: '3270' },
  { slug: 'bigblueterm', label: 'BigBlueTerm' },
  { slug: 'daddytimemono', label: 'DaddyTimeMono' },
  { slug: 'departuremono', label: 'DepartureMono' },
  { slug: 'fantasquesansm', label: 'FantasqueSansM' },
  { slug: 'hack', label: 'Hack' },
  { slug: 'heavydata', label: 'HeavyData' },
  { slug: 'hurmit', label: 'Hurmit' },
  { slug: 'iosevkatermslab', label: 'IosevkaTermSlab' },
  { slug: 'lekton', label: 'Lekton' },
  { slug: 'monofur', label: 'Monofur' },
  { slug: 'monoid', label: 'Monoid' },
  { slug: 'mononoki', label: 'Mononoki' },
  { slug: 'mplus', label: 'M+ Code' },
  { slug: 'opendyslexic', label: 'OpenDyslexic' },
  { slug: 'profont', label: 'ProFont' },
  { slug: 'proggyclean', label: 'ProggyClean' },
  { slug: 'shuretechmono', label: 'ShureTechMono' },
  { slug: 'terminess', label: 'Terminess' },
];

// shared palette library — same slugs/labels/groups as
// tools/palettes.json. one list for every theme (except hub).
export const PALETTES = [
  { slug: 'renoise', label: 'Renoise', group: 'tracker' },
  { slug: 'p1-green', label: 'P1 Green', group: 'phosphor' },
  { slug: 'p3-amber', label: 'P3 Amber', group: 'phosphor' },
  { slug: 'p4-white', label: 'P4 White', group: 'phosphor' },
  { slug: 'solarized-dark', label: 'Solarized Dark', group: 'terminal' },
  { slug: 'solarized-light', label: 'Solarized Light', group: 'terminal' },
  { slug: 'dracula', label: 'Dracula', group: 'terminal' },
  { slug: 'monokai', label: 'Monokai', group: 'terminal' },
  { slug: 'nord', label: 'Nord', group: 'terminal' },
  { slug: 'gruvbox-dark', label: 'Gruvbox Dark', group: 'terminal' },
  { slug: 'gruvbox-light', label: 'Gruvbox Light', group: 'terminal' },
  { slug: 'tokyo-night', label: 'Tokyo Night', group: 'terminal' },
  { slug: 'catppuccin-mocha', label: 'Catppuccin Mocha', group: 'terminal' },
  { slug: 'catppuccin-macchiato', label: 'Catppuccin Macchiato', group: 'terminal' },
  { slug: 'catppuccin-latte', label: 'Catppuccin Latte', group: 'terminal' },
  { slug: 'one-dark', label: 'One Dark', group: 'terminal' },
  { slug: 'one-light', label: 'One Light', group: 'terminal' },
  { slug: 'night-owl', label: 'Night Owl', group: 'terminal' },
  { slug: 'ayu-dark', label: 'Ayu Dark', group: 'terminal' },
  { slug: 'everforest-dark', label: 'Everforest Dark', group: 'terminal' },
  { slug: 'everforest-light', label: 'Everforest Light', group: 'terminal' },
  { slug: 'kanagawa', label: 'Kanagawa', group: 'terminal' },
  { slug: 'rose-pine', label: 'Rose Pine', group: 'terminal' },
  { slug: 'afterglow', label: 'Afterglow', group: 'terminal' },
  { slug: 'argonaut', label: 'Argonaut', group: 'terminal' },
  { slug: 'atom', label: 'Atom', group: 'terminal' },
  { slug: 'ubuntu', label: 'Ubuntu', group: 'terminal' },
  { slug: 'tango-dark', label: 'Tango Dark', group: 'terminal' },
  { slug: 'tomorrow-night', label: 'Tomorrow Night', group: 'terminal' },
  { slug: 'oxocarbon', label: 'Oxocarbon', group: 'terminal' },
  { slug: 'c64', label: 'C64', group: 'hardware' },
  { slug: 'gameboy', label: 'Game Boy', group: 'hardware' },
  { slug: 'amiga', label: 'Amiga', group: 'hardware' },
  { slug: 'nes', label: 'NES', group: 'hardware' },
];

function storedTheme() {
  try { return localStorage.getItem(THEME_KEY) || 'renoise'; } catch { return 'renoise'; }
}
function storedFont() {
  try { return localStorage.getItem(FONT_KEY); } catch { return null; }
}
function storedPalettes() {
  try { return JSON.parse(localStorage.getItem(PALETTES_KEY) || '{}'); } catch { return {}; }
}
function savePalettes(map) {
  try { localStorage.setItem(PALETTES_KEY, JSON.stringify(map)); } catch { /* no storage */ }
}

export function applyFont(name, persist = true) {
  if (name === null || name === undefined) return;
  const value = FONTS.some((f) => f.slug === name) ? name : 'gohu';
  document.documentElement.dataset.font = value;
  const sel = document.getElementById('fontSelect');
  if (sel) sel.value = value;
  if (persist) {
    try { localStorage.setItem(FONT_KEY, value); } catch { /* no storage */ }
  }
}

export function applyPalette(name, persist = true) {
  const theme = document.documentElement.dataset.theme || 'renoise';
  const fallback = THEME_DEFAULT_PALETTE[theme];
  const value = PALETTES.some((p) => p.slug === name) ? name : fallback;
  if (value) {
    document.documentElement.dataset.palette = value;
    if (persist) {
      const map = storedPalettes();
      map[theme] = value;
      savePalettes(map);
    }
  } else {
    delete document.documentElement.dataset.palette;
  }
  const sel = document.getElementById('paletteSelect');
  if (sel) sel.value = value || '';
}

function buildSelect(sel, items, groups) {
  if (!sel) return;
  sel.textContent = '';
  const groupEls = {};
  for (const item of items) {
    const g = groups ? (item.group || '') : '';
    if (g && !groupEls[g]) {
      groupEls[g] = document.createElement('optgroup');
      groupEls[g].label = g;
      sel.appendChild(groupEls[g]);
    }
    const opt = document.createElement('option');
    opt.value = item.slug;
    opt.textContent = item.label;
    if (g) groupEls[g].appendChild(opt);
    else sel.appendChild(opt);
  }
}

export function applyTheme(name) {
  const value = THEMES.some((t) => t.slug === name) ? name : 'renoise';
  document.documentElement.dataset.theme = value;
  const sel = document.getElementById('themeSelect');
  if (sel) sel.value = value;
  const row = document.getElementById('paletteRow');
  // hub has no palettes — its palette IS the site language. hide the
  // picker properly: display none via .theme-row[hidden], disabled
  // so it leaves the tab order, aria-hidden for assistive tech.
  if (row) {
    row.hidden = value === 'hub';
    row.setAttribute('aria-hidden', String(value === 'hub'));
  }
  const paletteSel = document.getElementById('paletteSelect');
  if (paletteSel) paletteSel.disabled = value === 'hub';
  // the font follows the theme: switch to this theme's preferred font.
  // a manual font pick afterwards persists until the next theme change.
  applyFont(THEME_FONTS[value]);
  buildSelect(document.getElementById('paletteSelect'), PALETTES, true);
  const map = storedPalettes();
  applyPalette(map[value] || THEME_DEFAULT_PALETTE[value], false);
  try { localStorage.setItem(THEME_KEY, value); } catch { /* no storage */ }
}

function init() {
  buildSelect(document.getElementById('themeSelect'), THEMES, false);
  buildSelect(document.getElementById('fontSelect'), FONTS, false);
  const themeSel = document.getElementById('themeSelect');
  const paletteSel = document.getElementById('paletteSelect');
  const fontSel = document.getElementById('fontSelect');
  const panel = document.getElementById('theme-panel');
  const toggle = document.getElementById('btn-appearance');
  if (toggle && panel) {
    toggle.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      toggle.setAttribute('aria-expanded', String(!panel.hidden));
    });
  }
  if (themeSel) themeSel.addEventListener('change', () => applyTheme(themeSel.value));
  if (paletteSel) paletteSel.addEventListener('change', () => applyPalette(paletteSel.value, true));
  if (fontSel) fontSel.addEventListener('change', () => applyFont(fontSel.value, true));
  // restore: theme first (it sets the theme's preferred font), then a
  // stored manual font pick wins over the theme font until the next
  // theme change.
  applyTheme(storedTheme());
  const font = storedFont();
  if (font) applyFont(font, false);
}

window.TrackistThemes = { applyTheme, applyPalette, applyFont, THEMES, PALETTES, FONTS };
init();
