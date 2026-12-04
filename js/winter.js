/* Talentsmith winter look – PREVIEW ONLY (Desk d-winter, owner approved the idea Nov 24: "a test, shown to me first").
   Loaded by js/thanks.js only when this browser opted in:
     ?winter=on    snow on the top bar, snow cap on the logo, holly on the hotfix banner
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
    "header.top,header.ts-top{position:relative}" +
    "header.top::after,header.ts-top::after{content:'';position:absolute;left:0;right:0;bottom:-9px;height:18px;pointer-events:none;z-index:2;" +
      "background:url(" + IMG + "strip.webp) repeat-x left center/auto 18px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.45));opacity:.85}" +
    "header .brand{position:relative}" +
    "header .brand .wcap{position:absolute;left:-4px;top:-10px;width:36px;height:auto;transform:rotate(-10deg);pointer-events:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))}" +
    ".horn{position:relative}" +
    ".horn .wholly{position:absolute;right:-10px;top:-16px;width:58px;height:auto;transform:rotate(14deg);pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.55))}" +
    "@media(max-width:640px){.horn .wholly{width:46px;right:-6px;top:-14px}header.top::after,header.ts-top::after{height:15px;bottom:-7px;background-size:auto 15px}}" +
    "#tsSnow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40}" +
    /* race picker: winter faction scenes (same overlays as the normal ones) */
    ".classes[data-fac=horde]{background-image:linear-gradient(180deg,rgba(11,14,21,.05),rgba(11,14,21,.35)),url(" + IMG + "bg-horde-winter.webp)!important}" +
    ".classes[data-fac=alliance]{background-image:linear-gradient(180deg,rgba(11,14,21,.2),rgba(11,14,21,.45)),url(" + IMG + "bg-alliance-winter.webp)!important}" +
    /* changes page: gifts and coal */
    ".wl img.wgift{max-width:243px!important}.wl img.wcoal{max-width:170px!important}";
  document.head.appendChild(css);

  function decorate() {
    var b = document.querySelector("header .brand");
    if (b && !b.querySelector(".wcap")) {
      var c = new Image(); c.src = IMG + "cap.webp"; c.alt = ""; c.className = "wcap"; c.width = 36; c.height = 17;
      b.appendChild(c);
    }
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

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", decorate); else decorate();
})();
