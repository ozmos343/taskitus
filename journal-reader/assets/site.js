/* site.js — journal-reader: theme-toggle extras (see below). The theme
   toggle, living-background tiers and glyph field now come from
   /assets/shared/js/*. The ENTRIES data and the per-page app logic
   stay inline (data / differs by slug). */

/* theme-toggle extras — behaviour the shared toggle does not carry.
   the inline toggle set an aria-label on #themeToggle and redrew the glyph
   field after a theme change so the glyph colours match the ground.
   this listener is registered after the shared toggle's (site.js loads
   after it), so the redraw runs after the theme switch. if the shared
   toggle gains these, delete this block. */
(function(){
  var btn = document.getElementById("themeToggle");
  if(!btn) return;
  function syncAria(){
    var light = document.documentElement.getAttribute("data-theme") === "light";
    btn.setAttribute("aria-label", light ? "Theme: paper is on; switch to the dark default" : "Theme: dark is the default; switch to the paper variant");
  }
  btn.addEventListener("click", function(){
    if(window.__glyph && window.__glyph.redraw) window.__glyph.redraw();
    syncAria();
  });
  syncAria();
})();
