// trackist chrome — hamburger slide-in menu (left drawer).
//
// the transport bar is now a horizontally scrolling strip (title,
// play/stop/rec/follow/loop, position) with the hamburger pinned on
// the left and the theme button pinned on the right, always on
// screen. everything else that used to crowd the bar — files (the
// whole vfs browser), open/new/save/demo, bpm/lpb/lines/octave/step,
// fx digits, seq-nav — lives in this drawer, moved as DOM in
// index.html with the same ids, so app.js wiring is unchanged.
//
// this module only owns opening/closing the drawer. opening it asks
// the app to (re)load the files tree, which is what the old FILES
// sidebar tab did on switch. escape closes the drawer instead of
// toggling rec mode (capture phase, before app.js sees the key).

function el(id) { return document.getElementById(id); }

let open = false;

export function isMenuOpen() { return open; }

export function openMenu() {
  const menu = el('side-menu');
  const backdrop = el('menu-backdrop');
  const btn = el('btn-menu');
  if (!menu) return;
  open = true;
  menu.classList.add('open');
  menu.setAttribute('aria-hidden', 'false');
  if (backdrop) { backdrop.hidden = false; backdrop.classList.add('open'); }
  if (btn) btn.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-open');
  const app = window.trackerApp;
  if (app && typeof app.loadVfsTree === 'function') {
    // files browser lives in the drawer now; refresh it on open,
    // like the old files tab did. fire and forget — loadVfsTree
    // renders its own loading/error state.
    app.loadVfsTree(false);
  }
  const closeBtn = el('btn-menu-close');
  if (closeBtn) closeBtn.focus();
}

export function closeMenu() {
  const menu = el('side-menu');
  const backdrop = el('menu-backdrop');
  const btn = el('btn-menu');
  if (!menu) return;
  open = false;
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden', 'true');
  if (backdrop) { backdrop.hidden = true; backdrop.classList.remove('open'); }
  if (btn) btn.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}

export function toggleMenu() { if (open) closeMenu(); else openMenu(); }

function init() {
  const btn = el('btn-menu');
  const closeBtn = el('btn-menu-close');
  const backdrop = el('menu-backdrop');
  if (btn) btn.addEventListener('click', toggleMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (backdrop) backdrop.addEventListener('click', closeMenu);
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && open) {
      // drawer wins over app.js escape (which toggles rec mode)
      e.preventDefault();
      e.stopPropagation();
      closeMenu();
    }
  }, true);
}

window.TrackistChrome = { openMenu, closeMenu, toggleMenu, isMenuOpen };
init();
