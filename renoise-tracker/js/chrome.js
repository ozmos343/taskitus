// trackist chrome — hamburger slide-in menu (left drawer).
//
// the transport bar is now a horizontally scrolling strip (title,
// play/stop/rec/follow/loop, position) with the hamburger pinned on
// the left and the theme button pinned on the right, always on
// screen. everything else that used to crowd the bar lives in
// this drawer: bpm/lpb/lines/octave/step, fx digits, seq-nav on
// top, file explorer underneath (oz, Dec 11 2026). load local /
// new / save-export are toolbar controls inside the explorer;
// demos are files in its list, no demo button. ids unchanged,
// so app.js wiring is unchanged.
// dropping a module file on the drawer loads it (app.js owns the
// window drop handler; this module only paints the drag-over
// state on the file surface).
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
  // drag-and-drop onto the drawer file surface: highlight while a
  // file drag is over it. the drop itself bubbles to app.js's
  // window handler, which loads modules / samples — do not
  // stopPropagation here or the load never happens.
  const menu = el('side-menu');
  const files = el('panel-files');
  if (menu) {
    const setDrag = (on) => {
      menu.classList.toggle('drag-over', on);
      if (files) files.classList.toggle('drag-over', on);
    };
    menu.addEventListener('dragover', (e) => { e.preventDefault(); setDrag(true); });
    menu.addEventListener('dragleave', (e) => {
      if (!menu.contains(e.relatedTarget)) setDrag(false);
    });
    menu.addEventListener('drop', (e) => { e.preventDefault(); setDrag(false); });
  }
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
