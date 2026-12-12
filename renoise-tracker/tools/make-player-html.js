// Generate player.html from index.html with player identity in
// <head> (oz, Dec 11 2026): distinct title, description, og and
// twitter cards, manifest, apple-touch-icon and
// apple-mobile-web-app-title, so editor and player install as
// two different home-screen icons pointing at / and /player.
// Body is byte-identical to index.html; a test asserts that.
// Deploy staging copies the committed player.html (or re-runs
// this script) — never hand-copy index.html over it.
const fs = require('fs');
const path = require('path');
const DIR = path.resolve(__dirname, '..');
let html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');

const swaps = [
  ['<title>trackist</title>', '<title>trackist player</title>'],
  ['content="a renoise-style tracker in the browser — pattern editor, sampler, mixer and synth lab, loading .xrns, .mod, .xm, .s3m and .it modules, with a built-in chiptune library."',
   'content="trackist player: module music with the multitrack exposed — visualizer, channel meters, mute and solo, shuffle and repeat, and a chiptune library."'],
  ['<meta property="og:url" content="https://trackist.casuconsulto.click/" />',
   '<meta property="og:url" content="https://trackist.casuconsulto.click/player" />'],
  ['<meta property="og:title" content="trackist — a renoise-style tracker in the browser" />',
   '<meta property="og:title" content="trackist player — module music, multitrack exposed" />'],
  ['<meta property="og:description" content="a renoise-style tracker in the browser — pattern editor, sampler, mixer and synth lab, loading .xrns, .mod, .xm, .s3m and .it modules, with a built-in chiptune library." />',
   '<meta property="og:description" content="listen to .xrns, .mod, .xm, .s3m and .it modules with visualizer, channel meters, mute and solo, shuffle and repeat." />'],
  ['<meta property="og:image" content="https://trackist.casuconsulto.click/assets/og-image.png" />',
   '<meta property="og:image" content="https://trackist.casuconsulto.click/assets/og-image-player.png" />'],
  ['<meta property="og:image:alt" content="trackist — a tracker pattern grid in neon green, pink and cyan on black" />',
   '<meta property="og:image:alt" content="trackist player — waveform and channel meters in neon green, pink and cyan on black" />'],
  ['<meta name="twitter:title" content="trackist — a renoise-style tracker in the browser" />',
   '<meta name="twitter:title" content="trackist player — module music, multitrack exposed" />'],
  ['<meta name="twitter:description" content="a renoise-style tracker in the browser — pattern editor, sampler, mixer and synth lab, loading .xrns, .mod, .xm, .s3m and .it modules, with a built-in chiptune library." />',
   '<meta name="twitter:description" content="listen to .xrns, .mod, .xm, .s3m and .it modules with visualizer, channel meters, mute and solo, shuffle and repeat." />'],
  ['<meta name="twitter:image" content="https://trackist.casuconsulto.click/assets/og-image.png" />',
   '<meta name="twitter:image" content="https://trackist.casuconsulto.click/assets/og-image-player.png" />'],
  ['<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">',
   '<link rel="apple-touch-icon" href="/assets/apple-touch-icon-player.png">'],
  ['<link rel="manifest" href="/manifest.webmanifest">',
   '<link rel="manifest" href="/manifest-player.webmanifest">'],
  ['<meta name="theme-color" content="#101010">',
   '<meta name="theme-color" content="#080a0c">'],
  ['<meta name="apple-mobile-web-app-title" content="trackist">',
   '<meta name="apple-mobile-web-app-title" content="trackist player">'],
];
for (const [from, to] of swaps) {
  if (!html.includes(from)) throw new Error('make-player-html: missing ' + from);
  html = html.replace(from, to);
}
fs.writeFileSync(path.join(DIR, 'player.html'), html);
console.log('player.html written from index.html');
