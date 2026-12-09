/* Talentsmith winter look – LIVE Dec 7 to Jan 7 (was preview only) (Desk d-winter, owner approved the idea Nov 24: "a test, shown to me first").
   Loaded by js/thanks.js only when this browser opted in:
     ?winter=on    frosted logo with orbiting snowflakes, faction hats placed per race on portraits, holly on the hotfix banner (snow strip + logo snow cap removed Dec 4)
     ?winter=snow  the same + a few slow snowflakes falling
     ?winter=off   back to normal
   Dec 4 (owner: "make all the changes"): + winter Horde camp / Alliance hall behind the race picker,
     + changes page: gifts instead of the winners' podium, coal box instead of the stocks.
   Normal visitors never load this file. Art: owner's winter set (img/winter/). */
(function () {
  "use strict";
  var me = document.currentScript && document.currentScript.src || "";
  var IMG = me.replace(/js\/winter\.js.*$/, "") + "img/winter/";
  // LIVE for everyone Dec 7 – Jan 7 (owner Dec 7: "ship it to site"); ?winter=off opts a browser out
  var mode = "";
  try { mode = localStorage.getItem("ts_winter") || ""; } catch (e) {}
  if (mode === "off") return;
  if (!mode && Date.now() >= new Date(2027, 0, 8).getTime()) return;
  document.documentElement.classList.add("winter");

  var css = document.createElement("style");
  css.textContent =
    /* logo: frosted ring, snowflakes orbiting it, each flake turning slowly (owner Dec 4: L3) */
    "header .brand{position:relative}" +
    "header .brand>img:first-child{border-radius:50%;box-shadow:0 0 0 2px #cfeaff,0 0 10px rgba(150,210,255,.6)}" +
    ".worb{position:absolute;pointer-events:none;animation:wOrb 18s linear infinite}" +
    "header .brand .worb img{position:absolute;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;filter:drop-shadow(0 0 3px rgba(180,225,255,.9));animation:wSpin 7s linear infinite}" +
    "header .brand .worb img:nth-child(2){animation-duration:9s;animation-direction:reverse;width:7px;height:7px;margin:-3.5px 0 0 -3.5px}" +
    "header .brand .worb img:nth-child(3){animation-duration:11s;width:8px;height:8px;margin:-4px 0 0 -4px}" +
    "@keyframes wOrb{to{transform:rotate(360deg)}}@keyframes wSpin{to{transform:rotate(360deg)}}" +
    "@media(prefers-reduced-motion:reduce){.worb,.worb img{animation:none}}" +
    /* race portraits wear their faction's hat, placed per race (owner Dec 4: A2, tip hangs behind the head) */
    ".rhat{position:absolute;height:auto;pointer-events:none;z-index:5;filter:drop-shadow(0 2px 2px rgba(0,0,0,.6))}" +
    ".whw{position:relative;display:inline-block;flex:none;line-height:0}" +
    ".horn{position:relative}" +
    ".horn .wholly{position:absolute;right:-10px;top:-16px;width:58px;height:auto;transform:rotate(14deg);pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.55))}" +
    "@media(max-width:640px){.horn .wholly{width:46px;right:-6px;top:-14px}}" +
    "#tsSnow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40}" +
    // Dec 8 review (owner OK): snow only around the header/logo (and the empty side margins on wide screens), never over text; it fades once you scroll
    "#tsSnow{-webkit-mask-image:linear-gradient(#000 0,#000 var(--snowh,170px),transparent calc(var(--snowh,170px) + 120px));mask-image:linear-gradient(#000 0,#000 var(--snowh,170px),transparent calc(var(--snowh,170px) + 120px));transition:opacity .5s}html.scr #tsSnow{opacity:0}" +
    "@media(min-width:1180px){#tsSnow,html.scr #tsSnow{opacity:1;-webkit-mask-image:linear-gradient(to right,#000 0,#000 calc(50% - 580px),transparent calc(50% - 530px),transparent calc(50% + 530px),#000 calc(50% + 580px)),linear-gradient(#000 0,#000 var(--snowh,170px),transparent calc(var(--snowh,170px) + 120px));mask-image:linear-gradient(to right,#000 0,#000 calc(50% - 580px),transparent calc(50% - 530px),transparent calc(50% + 530px),#000 calc(50% + 580px)),linear-gradient(#000 0,#000 var(--snowh,170px),transparent calc(var(--snowh,170px) + 120px));-webkit-mask-composite:source-over;mask-composite:add}" +
    "html.scr #tsSnow{-webkit-mask-image:linear-gradient(to right,#000 0,#000 calc(50% - 580px),transparent calc(50% - 530px),transparent calc(50% + 530px),#000 calc(50% + 580px));mask-image:linear-gradient(to right,#000 0,#000 calc(50% - 580px),transparent calc(50% - 530px),transparent calc(50% + 530px),#000 calc(50% + 580px))}}" +
    /* race picker: winter faction scenes (same overlays as the normal ones) */
    ".classes[data-fac=horde]{background-image:linear-gradient(180deg,rgba(11,14,21,.05),rgba(11,14,21,.35)),url(" + IMG + "bg-horde-winter.webp)!important}" +
    ".classes[data-fac=alliance]{background-image:linear-gradient(180deg,rgba(11,14,21,.2),rgba(11,14,21,.45)),url(" + IMG + "bg-alliance-winter.webp)!important}" +
    /* changes page: gifts and coal */
    ".wl img.wgift{max-width:243px!important}.wl img.wcoal{max-width:170px!important}" +
    /* Dec 7 (owner approved option A): frost frame on the top tiles, hotfix banner, faction picker, best pick, calculator button, Ko-fi button */
    ".wfr{position:absolute;inset:0;pointer-events:none;z-index:3;border-style:solid;border-width:13px 7px 9px 7px;border-radius:inherit;" +
      "border-image:url(" + IMG + "frost-frame.webp) 60 30 38 30 round}" +
    /* Dec 7 (approved): ice sword before each nerf in the 'Lump of coal' box */
    ".wl .n ul{padding-left:0}.wl .n li{list-style:none;position:relative;padding-left:30px}" +
    ".wl .n li::before{content:'';position:absolute;left:0;top:2px;width:22px;height:22px;background:url(" + IMG + "ice-sword.webp) center/contain no-repeat;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}";
  css.textContent +=
    /* Dec 9 (approved): lantern string A over the Builds page picture; stockings hanging from both ends of the faction banner pole */
    ".phdr{overflow:visible}.wlan{position:absolute;left:-1%;width:102%;height:auto;top:-4px;pointer-events:none;z-index:3;filter:drop-shadow(0 4px 8px rgba(0,0,0,.6))}" +
    ".fban .wstk{position:absolute;height:115%;pointer-events:none;z-index:4;filter:drop-shadow(0 3px 5px rgba(0,0,0,.55))}";
  document.head.appendChild(css);

  function lanterns() {
    if (!/\/builds\/(index\.html)?$/.test(location.pathname)) return;
    var box = document.querySelector(".phdr"); if (!box || box.querySelector(".wlan")) return;
    var l = new Image(); l.src = IMG + "lanterns.webp"; l.alt = ""; l.className = "wlan"; l.width = 1600; l.height = 248; l.decoding = "async"; box.appendChild(l);
  }
  // banner geometry in the art's own pixels: pole height (fraction of the banner), pole ends (fraction of the width); stocking size and where its loop sits
  var STK = { horde: { pole: 55 / 301, ends: [.045, .955], r: 301 / 900, a: 171 / 360, loop: .421 }, alliance: { pole: 30 / 282, ends: [.06, .94], r: 282 / 900, a: 192 / 360, loop: .357 } };
  function stockings() {
    ["horde", "alliance"].forEach(function (f) {
      var img = document.querySelector('.fban img[src*="banner-' + f + '"]'); if (!img) return;
      var w = img.parentNode; if (w.querySelector(".wstk")) return; // .fban is exactly the banner's size, so % positions follow it
      var G = STK[f], wp = 1.15 * G.a * G.r * 100; // stocking width in % of the banner width
      G.ends.forEach(function (e, i) {
        var s = new Image(); s.src = IMG + "stocking-" + f + ".webp"; s.alt = ""; s.className = "wstk";
        var loop = i === 0 ? 1 - G.loop : G.loop; // the left one is mirrored, so its loop moves
        s.style.left = (e * 100 - loop * wp) + "%"; s.style.width = wp + "%"; s.style.top = (G.pole * 100 - 4) + "%";
        if (i === 0) s.style.transform = "scaleX(-1)";
        w.appendChild(s);
      });
    });
  }

  function decorate() {
    lanterns();
    stockings();
    logoHat();
    raceHats();
    frostFrames();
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
    snow(); // falling snow is part of the winter look (owner Dec 7)
    var band = function () { var e = document.querySelector(".hero picture") || document.querySelector("header.top, header.ts-top"); if (e) document.documentElement.style.setProperty("--snowh", Math.round(e.getBoundingClientRect().bottom + scrollY) + "px"); };
    band(); addEventListener("load", band); addEventListener("resize", band);
    addEventListener("scroll", function () { document.documentElement.classList.toggle("scr", scrollY > 90); }, { passive: true });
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
      return { x: Math.random() * W, y: top ? -s : Math.random() * H, s: s, v: 12 + s * 1.6, a: .44 + Math.random() * .32,
        sw: Math.random() * 6.28, sp: .4 + Math.random() * .6, r: Math.random() * 6.28, rv: (Math.random() - .5) * .4 };
    }
    size(); addEventListener("resize", size);
    var N = W < 700 ? 17 : 31; // 70% more (owner Dec 7)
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

  // per race (owner review Dec 4): head point the hat's opening sits on [x, y as share of the portrait],
  // mirror (face looks right → tip hangs left, behind the head), lean in degrees, size
  var HAT = {
    orc: [.45, .16, 0, 6, 1], tauren: [.50, .12, 0, 6, 1.15], troll: [.53, .16, 0, 6, 1], undead: [.37, .13, 1, -6, 1], windshaper: [.44, .13, 1, -5, 1.1],
    human: [.53, .22, 1, -6, 1], dwarf: [.57, .24, 1, -6, 1], nightelf: [.56, .12, 1, -6, 1], gnome: [.55, .13, 1, -7, 1], highorder: [.52, .16, 1, -5, 1.12]
  };

  var HORDE = { orc: 1, tauren: 1, troll: 1, undead: 1, windshaper: 1 };
  // hat art (inside of the hat cut out): top of the opening as share of width/height, height/width, width per 40 px portrait
  var ART = { h: [.47, .76, 121 / 128, 42], a: [.53, .78, 144 / 128, 37] };
  function hatOn(face, holder, ox, oy) {
    var m = /race-([a-z]+)\.webp/.exec(face.getAttribute("src") || ""), p = m && HAT[m[1]];
    if (!p) return;
    var f = HORDE[m[1]] ? "h" : "a", a = ART[f], sz = face.offsetWidth || (face.classList.contains("race-face") ? 46 : 40), k = sz / 40;
    var w = a[3] * k * p[4], h = w * a[2], ax = p[2] ? 1 - a[0] : a[0];
    var g = new Image(); g.alt = ""; g.className = "rhat"; g.src = IMG + "hat-" + (f === "h" ? "horde" : "alliance") + ".webp?v=3";
    g.style.width = w + "px";
    g.style.left = (ox + p[0] * sz - ax * w) + "px";
    g.style.top = (oy + p[1] * sz - a[1] * h) + "px";
    g.style.transform = "rotate(" + p[3] + "deg)" + (p[2] ? " scaleX(-1)" : "");
    holder.appendChild(g);
  }
  function logoHat() {
    var b = document.querySelector("header .brand"), av = b && b.querySelector("img");
    if (!av || b.querySelector(".worb")) return;
    var d = av.offsetWidth || 34, r = d / 2 + 1, o = document.createElement("span");
    o.className = "worb"; o.setAttribute("aria-hidden", "true");
    o.style.cssText = "left:" + av.offsetLeft + "px;top:" + av.offsetTop + "px;width:" + d + "px;height:" + d + "px";
    [0, 130, 245].forEach(function (deg) {
      var t = deg * Math.PI / 180, f = new Image(); f.src = IMG + "flake.webp"; f.alt = "";
      f.style.left = (d / 2 + r * Math.cos(t)) + "px"; f.style.top = (d / 2 + r * Math.sin(t)) + "px";
      o.appendChild(f);
    });
    b.appendChild(o);
  }
  function raceHats() {
    var faces = document.querySelectorAll(".pick .face, .race-face");
    for (var i = 0; i < faces.length; i++) {
      var fc = faces[i];
      if (fc.classList.contains("face")) {                       // result cards: the portrait sits absolutely in the card
        var card = fc.parentNode;
        if (card.querySelector(".rhat")) continue;
        hatOn(fc, card, fc.offsetLeft, fc.offsetTop);
      } else if (!fc.parentNode.classList.contains("whw")) {     // all-races list: wrap the portrait
        var w = document.createElement("span"); w.className = "whw";
        fc.parentNode.insertBefore(w, fc); w.appendChild(fc);
        hatOn(fc, w, 0, 0);
      }
    }
  }
  function frostFrames() {
    var els = [].slice.call(document.querySelectorAll(".tile, .horn, .fac-btn, .sackbtn, .mbtn"));
    var best = document.querySelector("#picks .pick"); if (best) els.push(best);
    els.forEach(function (el) {
      if (el.querySelector(":scope > .wfr")) return;
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      var i = document.createElement("i"); i.className = "wfr"; i.setAttribute("aria-hidden", "true"); el.appendChild(i);
    });
  }
  // the picker redraws its cards and race list on every choice
  var mo = new MutationObserver(function () { raceHats(); logoHat(); frostFrames(); });
  function watch() { ["picks", "raceGrid"].forEach(function (id) { var el = document.getElementById(id); if (el) mo.observe(el, { childList: true }); });
    document.querySelectorAll(".fac-btn").forEach(function (x) { mo.observe(x, { attributes: true, attributeFilter: ["aria-pressed"] }); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", decorate); else decorate();

})();
