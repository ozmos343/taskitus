/* assets/site.js — art-plates measured-glitch ticker (was inline in the
   viewer script and copied into every static plate page). One brief
   effect on one chrome element every ~18-40s; never on body text. */
/* measured glitch: one brief effect on one chrome element every ~18-40s.
   Never on body text, never on the element under the cursor or holding focus,
   never while the tab is hidden, fully off under prefers-reduced-motion. */
(function(){
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    var pool = document.querySelectorAll("h1, h2, .meta-title, .cue, .thumb, .nav button");
    var fx = ["fx-rgb", "fx-jitter", "fx-band"];
    var tick = function(){
      if (pool.length) {
        var el = pool[Math.floor(Math.random() * pool.length)];
        if (el && !document.hidden && !el.contains(document.activeElement) && !(el.matches && el.matches(":hover"))) {
          var c = fx[Math.floor(Math.random() * fx.length)];
          el.classList.add("glitching", c);
          setTimeout(function(){ el.classList.remove("glitching", c); }, 480);
        }
      }
      setTimeout(tick, 18000 + Math.random() * 22000);
    };
    setTimeout(tick, 12000 + Math.random() * 8000);
  }
})();
