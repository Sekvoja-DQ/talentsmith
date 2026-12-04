/* Talentsmith winter look – PREVIEW ONLY (Desk d-winter, owner approved the idea Nov 24: "a test, shown to me first").
   Loaded by js/thanks.js only when this browser opted in:
     ?winter=on    faction hat on the logo, faction hats on race portraits, holly on the hotfix banner (snow strip + logo snow cap removed Dec 4)
     ?winter=snow  the same + a few slow snowflakes falling
     ?winter=off   back to normal
   Dec 4 (owner: "make all the changes"): + winter Horde camp / Alliance hall behind the race picker,
     + changes page: gifts instead of the winners' podium, coal box instead of the stocks.
   Normal visitors never load this file. Art: owner's winter set (img/winter/). */
(function () {
  "use strict";
  var me = document.currentScript && document.currentScript.src || "";
  var IMG = me.replace(/js\/winter\.js.*$/, "") + "img/winter/";
  var mode = "";
  try { mode = localStorage.getItem("ts_winter") || ""; } catch (e) {}
  if (!mode) return;
  document.documentElement.classList.add("winter");

  var css = document.createElement("style");
  css.textContent =
    /* logo hat: follows the faction picked on the home page, classic red elsewhere */
    "header .brand{position:relative}" +
    "header .brand .what{position:absolute;left:-7px;top:-13px;width:30px;height:auto;transform:rotate(-16deg);pointer-events:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}" +
    /* race portraits wear their faction's hat */
    ".pick .rhat{position:absolute;left:9px;top:-9px;width:34px;height:auto;transform:rotate(-14deg);pointer-events:none;z-index:2;filter:drop-shadow(0 2px 2px rgba(0,0,0,.6))}" +
    ".whw{position:relative;display:inline-block;flex:none;line-height:0}" +
    ".whw .rhat{position:absolute;left:-6px;top:-20px;width:38px;height:auto;transform:rotate(-14deg);pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.6))}" +
    ".horn{position:relative}" +
    ".horn .wholly{position:absolute;right:-10px;top:-16px;width:58px;height:auto;transform:rotate(14deg);pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.55))}" +
    "@media(max-width:640px){.horn .wholly{width:46px;right:-6px;top:-14px}}" +
    "#tsSnow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40}" +
    /* race picker: winter faction scenes (same overlays as the normal ones) */
    ".classes[data-fac=horde]{background-image:linear-gradient(180deg,rgba(11,14,21,.05),rgba(11,14,21,.35)),url(" + IMG + "bg-horde-winter.webp)!important}" +
    ".classes[data-fac=alliance]{background-image:linear-gradient(180deg,rgba(11,14,21,.2),rgba(11,14,21,.45)),url(" + IMG + "bg-alliance-winter.webp)!important}" +
    /* changes page: gifts and coal */
    ".wl img.wgift{max-width:243px!important}.wl img.wcoal{max-width:170px!important}";
  document.head.appendChild(css);

  function decorate() {
    logoHat();
    raceHats();
    var h = document.querySelector(".horn");
    if (h && !h.querySelector(".wholly")) {
      var y = new Image(); y.src = IMG + "holly.webp"; y.alt = ""; y.className = "wholly"; y.width = 58; y.height = 44;
      h.appendChild(y);
    }
    // changes page: winners get gifts, nerfs get coal
    var wl = document.querySelector(".wl");
    if (wl && !wl.querySelector(".wgift")) {
      var win = wl.children[0], nerf = wl.querySelector(".n");
      var wi = win && win.querySelector("img"), ni = nerf && nerf.querySelector("img");
      if (wi) { wi.src = IMG + "gifts.webp"; wi.alt = "Horde and Alliance gifts"; wi.width = 243; wi.height = 120; wi.className = "wgift"; wi.removeAttribute("style"); }
      if (ni) { ni.src = IMG + "coal-box.webp"; ni.alt = "A gift box with a lump of coal"; ni.width = 170; ni.height = 135; ni.className = "wcoal"; ni.removeAttribute("style"); }
      var wh = win && win.querySelector("h2"), nh = nerf && nerf.querySelector("h2");
      if (wh) wh.textContent = wh.textContent.replace(/^Winners/, "Gifts");
      if (nh) nh.textContent = "Lump of coal";
    }
    if (mode === "snow") snow();
  }

  // a few slow flakes; nothing with reduced motion; paused when the tab is hidden
  function snow() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.getElementById("tsSnow")) return;
    var cv = document.createElement("canvas"); cv.id = "tsSnow"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1), flakes = [], last = 0, raf = 0;
    var spr = new Image(); spr.src = IMG + "flake.webp";
    function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function make(top) {
      var s = 6 + Math.random() * 10;
      return { x: Math.random() * W, y: top ? -s : Math.random() * H, s: s, v: 12 + s * 1.6, a: .3 + Math.random() * .4,
        sw: Math.random() * 6.28, sp: .4 + Math.random() * .6, r: Math.random() * 6.28, rv: (Math.random() - .5) * .4 };
    }
    size(); addEventListener("resize", size);
    var N = W < 700 ? 10 : 18;
    for (var i = 0; i < N; i++) flakes.push(make(false));
    function frame(t) {
      var dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v * dt; f.sw += f.sp * dt; f.r += f.rv * dt;
        var x = f.x + Math.sin(f.sw) * 14;
        if (f.y > H + f.s) flakes[i] = make(true);
        ctx.globalAlpha = f.a;
        if (spr.complete && spr.naturalWidth) {
          ctx.save(); ctx.translate(x, f.y); ctx.rotate(f.r); ctx.drawImage(spr, -f.s / 2, -f.s / 2, f.s, f.s); ctx.restore();
        } else { ctx.fillStyle = "#e8f2ff"; ctx.beginPath(); ctx.arc(x, f.y, f.s / 5, 0, 6.28); ctx.fill(); }
      }
      raf = requestAnimationFrame(frame);
    }
    document.addEventListener("visibilitychange", function () { cancelAnimationFrame(raf); last = 0; if (!document.hidden) raf = requestAnimationFrame(frame); });
    raf = requestAnimationFrame(frame);
  }

  var HORDE = { orc: 1, tauren: 1, troll: 1, undead: 1, windshaper: 1 };
  function hatFor(fac) { return IMG + "hat-" + (fac === "horde" ? "horde" : fac === "alliance" ? "alliance" : "classic") + ".webp"; }
  function logoHat() {
    var b = document.querySelector("header .brand");
    if (!b) return;
    var on = document.querySelector(".fac-btn[aria-pressed=true]");
    var src = hatFor(on && on.getAttribute("data-fac"));
    var h = b.querySelector(".what");
    if (!h) { h = new Image(); h.alt = ""; h.className = "what"; h.width = 30; h.height = 30; b.appendChild(h); }
    if (h.getAttribute("src") !== src) h.src = src;
  }
  function raceHats() {
    var faces = document.querySelectorAll(".pick .face, .race-face");
    for (var i = 0; i < faces.length; i++) {
      var f = faces[i], m = /race-([a-z]+)\.webp/.exec(f.getAttribute("src") || "");
      if (!m) continue;
      var src = hatFor(HORDE[m[1]] ? "horde" : "alliance");
      if (f.classList.contains("face")) {                       // result cards: the portrait is placed absolutely in the card
        var card = f.parentNode;
        if (card.querySelector(".rhat")) continue;
        var h = new Image(); h.src = src; h.alt = ""; h.className = "rhat"; card.appendChild(h);
      } else if (!f.parentNode.classList.contains("whw")) {     // all-races list: wrap the portrait
        var w = document.createElement("span"); w.className = "whw";
        f.parentNode.insertBefore(w, f); w.appendChild(f);
        var g = new Image(); g.src = src; g.alt = ""; g.className = "rhat"; w.appendChild(g);
      }
    }
  }
  // the picker redraws its cards and race list on every choice
  var mo = new MutationObserver(function () { raceHats(); logoHat(); });
  function watch() { ["picks", "raceGrid"].forEach(function (id) { var el = document.getElementById(id); if (el) mo.observe(el, { childList: true }); });
    document.querySelectorAll(".fac-btn").forEach(function (x) { mo.observe(x, { attributes: true, attributeFilter: ["aria-pressed"] }); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", decorate); else decorate();
})();
