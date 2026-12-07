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

  var nav = (window.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0]) || {}, q = (nav.name || "").split("#")[0].replace(/^[^?]*/, "") || location.search, // the home page rewrites its URL on load, so read the URL it was opened with
     force = /[?&]welcome=([123])/.exec(q), after = /[?&]after=1/.test(q);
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

  // Dec 7 (owner): a small framed card in the middle of the screen, not a strip; frames from the winter art
  var IMG = (document.currentScript && document.currentScript.src.replace(/js\/welcome\.js.*$/, "img/winter/")) || "/img/winter/";
  var FR = {
    frost: "background-clip:border-box!important;border-width:28px 50px 40px 50px;border-image:url(" + IMG + "frame-frost.webp) 130 240 190 240 round",
    horde: "background-clip:border-box!important;background-image:linear-gradient(#14120f,#14120f)!important;background-size:calc(100% - 40px) calc(100% - 70px)!important;background-position:20px 50px!important;background-repeat:no-repeat!important;background-color:transparent!important;border-width:78px 40px 40px 40px;border-image:url(" + IMG + "frame-horde.webp) 300 150 150 150 stretch",
    alliance: "background-clip:border-box!important;background-image:linear-gradient(#14120f,#14120f)!important;background-size:calc(100% - 40px) calc(100% - 44px)!important;background-position:20px 22px!important;background-repeat:no-repeat!important;background-color:transparent!important;border-width:44px 40px 40px 40px;border-image:url(" + IMG + "frame-alliance.webp) 160 150 150 150 stretch"
  };
  var frame = (/[?&]wf=(frost|horde|alliance)/.exec(q) || [])[1] || get("ts_wf") || "frost";
  function css() {
    var s = document.getElementById("tsWelCss"); if (!s) { s = document.createElement("style"); s.id = "tsWelCss"; document.head.appendChild(s); }
    s.textContent = ".tswb{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(5,7,12,.55);animation:tswelF .25s ease}"
      + ".tswel{box-sizing:border-box;position:relative;width:min(440px,100%);border-style:solid;" + FR[frame] + ";background:#14120f;background-clip:padding-box;background-origin:border-box;"
      + "box-shadow:0 18px 60px rgba(0,0,0,.7);animation:tswelIn .3s ease}"
      + ".tswel .in2{padding:18px 18px 8px;text-align:center;font:500 18px/1.5 'Alegreya Sans',Inter,system-ui,sans-serif;color:#ede4d3;overflow-wrap:anywhere}"
      + ".tswel .in2{padding-top:26px}.tswel a.lk{color:#f6d68e;font-weight:700;text-decoration:underline;text-underline-offset:3px}.tswel p{margin:0}"
      + ".tswel .row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;padding:14px 18px 16px}"
      + ".tswel .b{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 20px;border-radius:10px;font:700 17px 'Alegreya Sans',system-ui,sans-serif;cursor:pointer;text-decoration:none}"
      + ".tswel .go{background:#e9b44c;color:#1a1207;border:0}.tswel .ok{background:none;color:#ede4d3;border:1px solid rgba(233,180,76,.5)}"
      + ".tswel .x{position:absolute;top:2px;right:2px;width:44px;height:44px;border:0;background:none;color:#a39886;font-size:20px;cursor:pointer;border-radius:10px}"
      + ".tswel .x:hover,.tswel .x:focus-visible{color:#f6d68e}"
      + "@keyframes tswelIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}@keyframes tswelF{from{opacity:0}to{opacity:1}}"
      + "@media(prefers-reduced-motion:reduce){.tswb,.tswel{animation:none}}";
  }
  function show(level) {
    if (document.getElementById("tsWel")) return;
    css();
    var bg = document.createElement("div"); bg.className = "tswb"; bg.id = "tsWel"; bg.setAttribute("data-l", level);
    var t = TXT[level].replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }).replace("{L}", '<a class="lk" href="' + KOFI + '" target="_blank" rel="noopener">Support Talentsmith</a>');
    bg.innerHTML = '<div class="tswel" role="dialog" aria-modal="true" aria-labelledby="tsWelT"><button type="button" class="x" aria-label="Close">✕</button>'
      + '<div class="in2"><p id="tsWelT">' + t + '</p></div><div class="row">'
      + (level === 3 ? '<button type="button" class="b ok">Maybe later</button>' : '<button type="button" class="b go ok2">Let’s go</button>')
      + "</div></div>";
    document.body.appendChild(bg);
    var close = function (ev) { set("ts_wl" + level, "1"); track("wel-close", { lvl: level }); bg.remove(); document.removeEventListener("keydown", esc); };
    var esc = function (e) { if (e.key === "Escape") close(); };
    bg.querySelectorAll(".x,.ok,.ok2").forEach(function (b) { b.addEventListener("click", close); });
    var a = bg.querySelector("a.lk"); if (a) a.addEventListener("click", function () { track("wel-support"); set("ts_wl3", "1"); setTimeout(function () { bg.remove(); }, 50); });
    document.addEventListener("keydown", esc);
    (bg.querySelector(".ok2,.ok") || bg.querySelector(".x")).focus({ preventScroll: true });
    track("wel-shown", { lvl: level, frame: frame });
  }
  // owner test bar: ?preview=on&wtest=1 – Visit 1 / 2 / 3, Reset, and the frame to try
  function testBar() {
    var d = document.createElement("div"); d.id = "tsWelTest";
    d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:1001;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:8px;border-radius:12px;background:rgba(10,12,18,.95);border:1px solid rgba(233,180,76,.5);font:700 15px 'Alegreya Sans',system-ui,sans-serif";
    var B = function (lab, fn, on) { var b = document.createElement("button"); b.type = "button"; b.textContent = lab; b.style.cssText = "min-height:40px;padding:0 12px;border-radius:9px;cursor:pointer;font:inherit;border:1px solid rgba(233,180,76,.55);background:" + (on ? "#e9b44c;color:#1a1207" : "#1b1f2a;color:#f6d68e"); b.onclick = fn; d.appendChild(b); };
    [1, 2, 3].forEach(function (k) { B("Visit " + k, function () { var o = document.getElementById("tsWel"); if (o) o.remove(); show(k); }); });
    B("Reset", function () { ["ts_vn", "ts_vt", "ts_wl1", "ts_wl2", "ts_wl3", "ts_wl3t", "ts_thx"].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} }); location.href = location.pathname + "?wtest=1"; });
    ["frost", "horde", "alliance"].forEach(function (f) { B(f[0].toUpperCase() + f.slice(1), function () {
      frame = f; set("ts_wf", f); css(); var o = document.getElementById("tsWel"), lv = o ? +o.getAttribute("data-l") : 0;
      d.remove(); testBar(); if (lv) { o.remove(); show(lv); } }, f === frame); });
    document.body.appendChild(d);
  }
  function run() {
    if (/[?&]wtest=1/.test(q)) { testBar(); return; }
    if (lvl < 3) { if (!get("ts_wl" + lvl)) setTimeout(function () { show(lvl); }, 1500); return; }
    // visit 3+: only after the visitor copies, shares or saves a build; at most once every 14 days; closed = never again
    if (get("ts_wl3")) return;
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("#share, #doneCopy, #doneImg, #saveImg, [data-umami-event='share-image'], [data-umami-event='save-video']");
      if (!b || get("ts_wl3") || document.getElementById("tsWel")) return;
      var last = +get("ts_wl3t") || 0; if (Date.now() - last < 14 * DAY) return;
      setTimeout(function () { show(3); set("ts_wl3t", String(Date.now())); }, 1500);
    }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
