/* CYBERGNOSIS offline / PWA patch (deployed copy).
 *
 * Behaviour the player asked for: on first opening, offer to save the
 * game for offline play. Nothing is downloaded for offline use until
 * the player says yes — the service worker is only registered on save.
 *
 * Keys live under the game's own namespace: cybergnosis_v1_pwa_*.
 * Saves (Gnosis / Codex) already live in localStorage, so they carry
 * over into offline play untouched.
 *
 * For the source merge (Markus): this file can live in public/pwa.js
 * and be referenced from index.html the same way, or its logic can move
 * into main.ts. Either way the choice key and the prompt copy should
 * stay the same so players who already saved don't get asked again.
 */
(function () {
  "use strict";

  var CHOICE_KEY = "cybergnosis_v1_pwa_choice"; // "saved" | "declined"
  var SW_URL = "sw.js";
  var SW_SCOPE = "./";

  var isIOS =
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  var swSupported = "serviceWorker" in navigator;

  var deferredInstallPrompt = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredInstallPrompt = e;
    var btn = document.getElementById("cyber-pwa-install-btn");
    if (btn) btn.style.display = "";
  });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function injectStyles() {
    if (document.getElementById("cyber-pwa-styles")) return;
    var s = document.createElement("style");
    s.id = "cyber-pwa-styles";
    s.textContent =
      ".cyber-pwa-wrap{position:fixed;left:0;right:0;bottom:0;z-index:9999;display:flex;justify-content:center;padding:12px 12px calc(12px + env(safe-area-inset-bottom));pointer-events:none;font-family:monospace,monospace}" +
      ".cyber-pwa-card{pointer-events:auto;width:min(430px,100%);background:#070b10;border:1px solid #00ff41;box-shadow:0 0 24px rgba(0,255,65,.25);color:#ccffcc;padding:14px 16px;text-align:left}" +
      ".cyber-pwa-card h2{margin:0 0 6px;font-size:14px;letter-spacing:.12em;color:#00ff41}" +
      ".cyber-pwa-card p{margin:0 0 12px;font-size:13px;line-height:1.5;color:#ccffcc}" +
      ".cyber-pwa-card .cyber-pwa-ios{color:#00ffcc;font-size:12px}" +
      ".cyber-pwa-row{display:flex;gap:8px;flex-wrap:wrap}" +
      ".cyber-pwa-btn{flex:1 1 auto;min-width:120px;background:#09141f;color:#00ff41;border:1px solid #00ff41;font-family:monospace,monospace;font-size:13px;letter-spacing:.08em;padding:10px 12px;cursor:pointer}" +
      ".cyber-pwa-btn:active{background:#00ff41;color:#070b10}" +
      ".cyber-pwa-btn.ghost{color:#7da0b8;border-color:#7da0b8;background:transparent}" +
      ".cyber-pwa-status{margin-top:10px;font-size:12px;color:#00ffcc;display:none}" +
      ".cyber-pwa-toast{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:10000;background:#070b10;border:1px solid #00ffcc;color:#ccffcc;font-family:monospace,monospace;font-size:13px;padding:10px 14px;display:none;max-width:min(430px,92vw);text-align:center}" +
      ".cyber-pwa-toast button{margin-left:10px;background:#09141f;color:#00ff41;border:1px solid #00ff41;font-family:monospace,monospace;font-size:12px;padding:4px 10px;cursor:pointer}";
    document.head.appendChild(s);
  }

  function showToast(text, buttonLabel, onButton) {
    var t = document.getElementById("cyber-pwa-toast");
    if (!t) {
      t = el("div", "cyber-pwa-toast");
      t.id = "cyber-pwa-toast";
      document.body.appendChild(t);
    }
    t.textContent = text;
    if (buttonLabel) {
      var b = el("button", "", buttonLabel);
      b.addEventListener("click", function () {
        t.style.display = "none";
        if (onButton) onButton();
      });
      t.appendChild(b);
    }
    t.style.display = "block";
    if (!buttonLabel) setTimeout(function () { t.style.display = "none"; }, 5000);
  }

  function setStatus(text) {
    var s = document.getElementById("cyber-pwa-status");
    if (s) {
      s.textContent = text;
      s.style.display = "block";
    }
  }

  function registerServiceWorker() {
    return navigator.serviceWorker.register(SW_URL, { scope: SW_SCOPE });
  }

  function watchForUpdates(registration) {
    if (!registration) return;
    registration.addEventListener("updatefound", function () {
      var next = registration.installing;
      if (!next) return;
      next.addEventListener("statechange", function () {
        if (next.state === "installed" && navigator.serviceWorker.controller) {
          showToast("UPDATE AVAILABLE — reload for the latest build.", "RELOAD", function () {
            if (registration.waiting) {
              registration.waiting.postMessage({ type: "SKIP_WAITING" });
            } else {
              window.location.reload();
            }
          });
        }
      });
    });
    var refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });
  }

  function saveForOffline(statusEl) {
    if (!swSupported) {
      setStatus("OFFLINE SAVE IS NOT SUPPORTED IN THIS BROWSER.");
      return;
    }
    if (!navigator.onLine) {
      setStatus("YOU ARE OFFLINE RIGHT NOW — RECONNECT, THEN SAVE.");
      return;
    }
    setStatus("SAVING… DOWNLOADING THE GAME FOR OFFLINE PLAY.");
    registerServiceWorker()
      .then(function (registration) {
        watchForUpdates(registration);
        // install precaches the game; ready resolves once the worker
        // is active and the cache is filled.
        return navigator.serviceWorker.ready;
      })
      .then(function () {
        try { localStorage.setItem(CHOICE_KEY, "saved"); } catch (e) {}
        setStatus("SAVED — YOU CAN PLAY OFFLINE NOW. ADD IT TO YOUR HOME SCREEN TO KEEP IT HANDY.");
        setTimeout(closePrompt, 2600);
      })
      .catch(function () {
        setStatus("SAVE FAILED — CHECK YOUR CONNECTION AND TRY AGAIN.");
      });
  }

  function closePrompt() {
    var w = document.getElementById("cyber-pwa-wrap");
    if (w) w.remove();
  }

  function showFirstOpenPrompt() {
    injectStyles();
    if (document.getElementById("cyber-pwa-wrap")) return;

    var wrap = el("div", "cyber-pwa-wrap");
    wrap.id = "cyber-pwa-wrap";
    var card = el("div", "cyber-pwa-card");

    card.appendChild(el("h2", "", "SAVE CYBERGNOSIS FOR OFFLINE PLAY?"));
    var body = el("p", "", "Save the game on this device and you can play it with no connection. Your Gnosis and Codex saves stay on this device either way.");
    card.appendChild(body);

    if (isIOS && !isStandalone) {
      card.appendChild(el("p", "cyber-pwa-ios", "On iPhone: tap Share, then Add to Home Screen. That keeps the saved game on your home screen."));
    }
    if (!swSupported) {
      card.appendChild(el("p", "cyber-pwa-ios", "This browser cannot save games for offline play."));
    }

    var row = el("div", "cyber-pwa-row");
    var saveBtn = el("button", "cyber-pwa-btn", "SAVE FOR OFFLINE");
    saveBtn.addEventListener("click", function () { saveForOffline(); });
    row.appendChild(saveBtn);

    var installBtn = el("button", "cyber-pwa-btn", "INSTALL APP");
    installBtn.id = "cyber-pwa-install-btn";
    installBtn.style.display = deferredInstallPrompt ? "" : "none";
    installBtn.addEventListener("click", function () {
      if (!deferredInstallPrompt) return;
      var p = deferredInstallPrompt;
      deferredInstallPrompt = null;
      installBtn.style.display = "none";
      p.prompt();
      p.userChoice.then(function (choice) {
        if (choice.outcome === "accepted") {
          try { localStorage.setItem(CHOICE_KEY, "saved"); } catch (e) {}
          setStatus("INSTALLING — THE GAME WILL APPEAR ON YOUR HOME SCREEN.");
          setTimeout(closePrompt, 2000);
        }
      });
    });
    row.appendChild(installBtn);

    var laterBtn = el("button", "cyber-pwa-btn ghost", "NOT NOW");
    laterBtn.addEventListener("click", function () {
      try { localStorage.setItem(CHOICE_KEY, "declined"); } catch (e) {}
      closePrompt();
    });
    row.appendChild(laterBtn);
    card.appendChild(row);

    var status = el("div", "cyber-pwa-status");
    status.id = "cyber-pwa-status";
    card.appendChild(status);

    wrap.appendChild(card);
    document.body.appendChild(wrap);
  }

  function maybeShowPrompt() {
    // Already saved, already declined, or already running installed: stay quiet.
    var choice = null;
    try { choice = localStorage.getItem(CHOICE_KEY); } catch (e) {}
    if (choice || isStandalone) return;
    // Don't cover the game the instant it opens; let the menu land first.
    setTimeout(showFirstOpenPrompt, 1200);
  }

  // If the player already saved, keep the worker registered and watch
  // for updates in the background — no prompt, no download on open.
  function resumeSaved() {
    var choice = null;
    try { choice = localStorage.getItem(CHOICE_KEY); } catch (e) {}
    if (choice !== "saved" || !swSupported) return;
    registerServiceWorker().then(watchForUpdates).catch(function () {});
  }

  window.addEventListener("offline", function () {
    showToast("YOU ARE OFFLINE — THE SAVED GAME KEEPS PLAYING.");
  });
  window.addEventListener("online", function () {
    showToast("BACK ONLINE.");
  });

  // Re-open the prompt on demand (console / future menu hook):
  //   window.__CYBER_PWA__.askAgain()
  window.__CYBER_PWA__ = {
    askAgain: function () {
      try { localStorage.removeItem(CHOICE_KEY); } catch (e) {}
      showFirstOpenPrompt();
    },
    choice: function () {
      try { return localStorage.getItem(CHOICE_KEY); } catch (e) { return null; }
    },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      resumeSaved();
      maybeShowPrompt();
    });
  } else {
    resumeSaved();
    maybeShowPrompt();
  }
})();
