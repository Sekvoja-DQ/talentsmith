/* Talentsmith welcome strip (owner Dec 7, PREVIEW: only with ?preview=on until approved).
   Visit count = js/thanks.js ts_vn (one sitting; 30 min idle starts a new visit). If storage fails, nothing shows.
     visit 1   welcome line at the top of the page (under the site header)
     visit 2   "back at the anvil" line at the top
     visit 3+  support line, right under the button the visitor just used to copy/share/save a build,
               at most once every 14 days
   A strip sits in the page flow (never fixed, never over the talent trees). One ✕; closed = that level never again.
   Holiday wording until Jan 6 (inclusive), normal wording after.
   Test (preview only): ?welcome=1|2|3 forces a level and forgets its ✕; &after=1 shows the after-holiday wording.
   Umami: wel-shown (lvl), wel-close (lvl), wel-support. */
(function () {
  "use strict";
  var KOFI = "https://ko-fi.com/bigdforever", DAY = 864e5;
  var ok = true;
  function get(k) { try { return localStorage.getItem(k) || ""; } catch (e) { ok = false; return ""; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) { ok = false; } }
  function track(n, d) { try { if (window.umami) umami.track(n, d); } catch (e) {} }
  try { localStorage.setItem("ts_wtest", "1"); localStorage.removeItem("ts_wtest"); } catch (e) { return; }

  var q = location.search, force = /[?&]welcome=([123])/.exec(q), after = /[?&]after=1/.test(q);
  var n = +get("ts_vn") || 1, lvl = Math.min(3, n);
  if (force) { lvl = +force[1]; try { localStorage.removeItem("ts_wl" + lvl); if (lvl === 3) localStorage.removeItem("ts_wl3t"); } catch (e) {} }
  if (!ok) return;
  var holiday = !after && Date.now() < new Date(2027, 0, 7).getTime();
  var badge = " and get a supporter badge";

  var TXT = {
    1: holiday ? "Welcome to the forge, traveller. Pick a class, spend your points, share your build. Happy holidays!"
               : "Welcome to the forge, traveller. Pick a class, spend your points, share your build.",
    2: "Back at the anvil? Good to see you. The forge is warm.",
    3: holiday ? "You’re a regular now. If the holiday spirit is running high, the forge runs on coffee: {L}" + badge + ". No pressure, builds stay free forever."
               : "You’re a regular now. The forge runs on coffee: {L}" + badge + ". Builds stay free forever."
  };

  function css() {
    if (document.getElementById("tsWelCss")) return;
    var s = document.createElement("style"); s.id = "tsWelCss";
    s.textContent = ".tswel{box-sizing:border-box;position:relative;display:block;width:min(1100px,calc(100% - 24px));margin:10px auto;padding:12px 52px 12px 16px;"
      + "border:1px solid rgba(233,180,76,.5);border-radius:12px;background:rgba(20,18,16,.92);box-shadow:0 4px 18px rgba(0,0,0,.35);"
      + "font:500 16px/1.45 'Alegreya Sans',Inter,system-ui,sans-serif;color:#ede4d3;overflow-wrap:anywhere;animation:tswelIn .35s ease}"
      + ".tswel p{margin:0}.tswel a{color:#f6d68e;font-weight:700;text-decoration:underline;text-underline-offset:3px}"
      + ".tswel .x{position:absolute;top:50%;right:4px;transform:translateY(-50%);width:44px;height:44px;border:0;background:none;color:#a39886;font-size:20px;line-height:1;cursor:pointer;border-radius:10px}"
      + ".tswel .x:hover,.tswel .x:focus-visible{color:#f6d68e;outline:2px solid rgba(233,180,76,.6);outline-offset:-4px}"
      + ".tswel.in{width:100%;margin:12px 0}"
      + "@keyframes tswelIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}"
      + "@media(prefers-reduced-motion:reduce){.tswel{animation:none}}";
    document.head.appendChild(s);
  }
  function strip(level) {
    css();
    var d = document.createElement("div"); d.className = "tswel"; d.id = "tsWel"; d.setAttribute("role", "status");
    var t = TXT[level].replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; })
      .replace("{L}", '<a href="' + KOFI + '" target="_blank" rel="noopener">Support Talentsmith</a>');
    d.innerHTML = "<p>" + t + '</p><button type="button" class="x" aria-label="Close">✕</button>';
    d.querySelector(".x").addEventListener("click", function () { set("ts_wl" + level, "1"); track("wel-close", { lvl: level }); d.remove(); });
    var a = d.querySelector("a"); if (a) a.addEventListener("click", function () { track("wel-support"); });
    track("wel-shown", { lvl: level });
    return d;
  }
  function top(level) {
    if (document.getElementById("tsWel")) return;
    var d = strip(level), h = document.querySelector("body > header, header.top, header.ts-top");
    if (h && h.parentNode) h.parentNode.insertBefore(d, h.nextSibling); else document.body.insertBefore(d, document.body.firstChild);
  }

  function run() {
    if (lvl < 3) { if (!get("ts_wl" + lvl)) top(lvl); return; }
    // visit 3+: only after the visitor copies, shares or saves a build; at most once every 14 days; ✕ = never again
    if (get("ts_wl3")) return;
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("#share, #doneCopy, #doneImg, #saveImg, [data-umami-event='share-image'], [data-umami-event='save-video']");
      if (!b || get("ts_wl3") || document.getElementById("tsWel")) return;
      var last = +get("ts_wl3t") || 0; if (Date.now() - last < 14 * DAY) return;
      setTimeout(function () {
        if (document.getElementById("tsWel")) return;
        var c = b; while (c.parentElement && c.parentElement !== document.body && /flex|grid/.test(getComputedStyle(c.parentElement).display)) c = c.parentElement;
        var d = strip(3); d.classList.add("in"); c.parentNode.insertBefore(d, c.nextSibling);
        set("ts_wl3t", String(Date.now()));
      }, 1200);
    }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
