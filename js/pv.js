/* Talentsmith review proposals, Dec 8 (from the BigD design review + marketing review, filtered by Claude).
   PREVIEW ONLY: loaded by js/thanks.js when localStorage.tsPreview is set (?preview=on). Nothing here reaches normal visitors.
   When the owner approves an item, it moves into the real page source and its block is deleted from this file. */
(function () {
  "use strict";
  var H = document.documentElement;
  if (!H.classList.contains("pv")) return;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var brand = $("header .brand"), BASE = brand ? brand.getAttribute("href") : "./";
  if (BASE === "./") BASE = "";

  var css = ""
  /* P1 snow: only around the header/logo and, on wide screens, in the side margins – never over text */
  + "html.pv #tsSnow{-webkit-mask-image:linear-gradient(#000 0,#000 var(--snowh,170px),transparent calc(var(--snowh,170px) + 120px));mask-image:linear-gradient(#000 0,#000 var(--snowh,170px),transparent calc(var(--snowh,170px) + 120px));transition:opacity .5s}"
  + "html.pv.scr #tsSnow{opacity:0}"
  + "@media(min-width:1180px){html.pv #tsSnow,html.pv.scr #tsSnow{opacity:1;-webkit-mask-image:linear-gradient(to right,#000 0,#000 calc(50% - 580px),transparent calc(50% - 530px),transparent calc(50% + 530px),#000 calc(50% + 580px)),linear-gradient(#000 0,#000 var(--snowh,170px),transparent calc(var(--snowh,170px) + 120px));mask-image:linear-gradient(to right,#000 0,#000 calc(50% - 580px),transparent calc(50% - 530px),transparent calc(50% + 530px),#000 calc(50% + 580px)),linear-gradient(#000 0,#000 var(--snowh,170px),transparent calc(var(--snowh,170px) + 120px));-webkit-mask-composite:source-over;mask-composite:add}"
  + "html.pv.scr #tsSnow{-webkit-mask-image:linear-gradient(to right,#000 0,#000 calc(50% - 580px),transparent calc(50% - 530px),transparent calc(50% + 530px),#000 calc(50% + 580px));mask-image:linear-gradient(to right,#000 0,#000 calc(50% - 580px),transparent calc(50% - 530px),transparent calc(50% + 530px),#000 calc(50% + 580px))}}"
  /* P2 readability: brighter secondary text everywhere */
  + "html.pv{--muted:#c2b8a6}"
  /* P3 nav: Calculator · Builds · Races · Changes (+ Classes on wide screens); BigD moves to the footer */
  + "html.pv header .nbs .nb[href^='https://bigdforever.com']{display:none}"
  + "html.pv .pvbigd{margin:10px 0 0;font-size:16px}html.pv .pvbigd a{color:var(--gold-soft)}"
  + "@media(max-width:699px){html.pv header nav .pvw{display:none}}"
  /* P4 hidden prototype pages: badge off */
  + "html.pv .proto{display:none}"
  /* P5 build pages: talent cards use the full width (no empty third column) */
  + "html.pv .bsec > .grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))}"
  + "@media(min-width:1300px){html.pv .wrap{max-width:1160px}}"
  /* HOME */
  + "html.pv .hero picture img{display:block;margin:0 auto;width:auto;max-width:100%;height:auto;max-height:min(30vh,300px);aspect-ratio:auto;object-fit:contain}"
  + "html.pv .hero .kicker,html.pv .hero .tiles{display:none}"
  + "html.pv .pvhead{margin:6px 0 0;font:700 clamp(27px,6.4vw,44px)/1.12 var(--f-display);color:var(--gold-soft);text-wrap:balance;max-width:820px}"
  + "html.pv .pvhead span{display:block;color:var(--ink);font-size:.62em;margin-top:8px}"
  + "html.pv .pvsub{margin:0;max-width:640px;font-size:18px;color:var(--muted)}"
  + "html.pv .hero .calc-go{margin:4px 0 0}html.pv .hero .calc-go .btn{font-size:19px;padding:15px 28px}"
  + "html.pv .pvlinks{margin:0;font-size:17px}html.pv .pvlinks a{color:var(--gold-soft);font-weight:700}"
  + "html.pv .hero .stamp{font-size:15px;max-width:560px}"
  + "html.pv .pvcard{display:flex;align-items:center;gap:12px;padding:12px 14px}"
  + "html.pv .pvcard b{flex:1}html.pv .pvcard .pvl{display:flex;gap:8px;flex-wrap:wrap}"
  + "html.pv .pvcard .pvl a{display:inline-flex;align-items:center;min-height:38px;padding:0 12px;border:1px solid rgba(233,180,76,.5);border-radius:8px;color:var(--gold-soft);font-weight:700;font-size:15px;text-decoration:none}"
  + "html.pv .pvcard .pvl{flex-wrap:nowrap}@media(min-width:700px){html.pv .calc-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}}"
  + "html.pv .sec-tog[data-pv]::after{content:attr(data-pv) ' ▸';width:auto;height:auto;border:1px solid rgba(233,180,76,.6);border-radius:999px;padding:6px 14px;font:700 15px/1.1 var(--f-body);letter-spacing:0;text-transform:none;color:var(--gold-soft);transform:none;white-space:nowrap}"
  + "html.pv .sec-tog[data-pv][aria-expanded='true']::after{content:'Hide ▴';transform:none}"
  + "html.pv .sec-tog{flex-wrap:wrap;row-gap:8px}"
  /* CALCULATOR: Copy build link is the main button, Play order a normal one; tree dots on phones */
  + "html.pv #share{order:-2;grid-column:1/5;background:linear-gradient(180deg,#f6d68e,#e9b44c);color:#1a1207;border-color:#e9b44c;font-weight:800;font-size:17px;padding:12px}"
  + "html.pv #playBtn{order:-1;grid-column:auto/span 2;background:none;color:var(--ink);border:1px solid rgba(63,213,133,.6);box-shadow:none;font-size:15px;padding:5px 12px 5px 5px}"
  + "html.pv #playBtn .pi{background:linear-gradient(180deg,#3fd585,#1f9d57)}"
  + "html.pv .pvdots{display:none}"
  + "@media(max-width:699px){html.pv .pvdots{display:flex;justify-content:center;gap:8px;margin:8px 0 2px}html.pv .pvdots button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px;border:1px solid var(--edge,#2c3242);border-radius:999px;font:700 15px var(--f-body);color:var(--muted)}html.pv .pvdots button::before{content:'';width:8px;height:8px;border-radius:50%;background:currentColor;opacity:.5}html.pv .pvdots button.on{color:var(--gold-soft);border-color:var(--gold)}html.pv .pvdots button.on::before{opacity:1}}";
  var st = document.createElement("style"); st.id = "pvCss"; st.textContent = css; document.head.appendChild(st);

  /* snow band height = bottom of the header (or the hero logo on the home page); fades out once you scroll */
  function band() { var e = $(".hero picture") || $("header.top, header.ts-top"); if (e) H.style.setProperty("--snowh", Math.round(e.getBoundingClientRect().bottom + scrollY) + "px"); }
  addEventListener("scroll", function () { H.classList.toggle("scr", scrollY > 90); }, { passive: true });
  addEventListener("resize", band); addEventListener("load", band); band();

  /* nav */
  var nav = $("header.top nav, header.ts-top nav");
  if (nav) nav.innerHTML = '<a href="' + BASE + 'calculator.html">Calculator</a><a href="' + BASE + 'builds/">Builds</a><a href="' + (BASE || "./") + '#picker">Races</a><a href="' + BASE + 'changes.html">Changes</a><a class="pvw" href="' + BASE + 'classes/">Classes</a>';
  var foot = $("footer .wrap") || $("footer");
  if (foot && !foot.querySelector('a[href*="bigdforever.com"]')) { var p = document.createElement("p"); p.className = "pvbigd"; p.innerHTML = 'Partner site: <a href="https://bigdforever.com/" rel="noopener">BigD Forever</a>'; foot.appendChild(p); }

  + "@media(min-width:1300px){html.pv .wrap{max-width:1160px}}"
  /* HOME */
  var hsrc = $(".hero picture source"); if (hsrc) hsrc.remove(); // phones get the wide (shorter) logo picture
  var hero = $(".hero-text");
  if (hero && $("#picker")) {
    var h = document.createElement("div"); h.className = "pvhero"; h.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:12px";
    h.innerHTML = '<p class="pvhead">Plan your WoW Forever build.<span>Updated after every hotfix.</span></p>'
      + '<p class="pvsub">Talent calculator for all 9 classes, ready meta and off-meta builds, and the best race for your spec.</p>'
      + '<p class="calc-go"><a class="btn primary" href="calculator.html">Open the talent calculator</a></p>'
      + '<p class="pvlinks"><a href="builds/">Ready builds</a> · <a href="#picker">Best race for your spec</a></p>';
    var k = $(".kicker", hero); hero.insertBefore(h, k || hero.firstChild);
    var stamp = $(".stamp", hero); if (stamp) stamp.innerHTML = "Made by a WoW Forever player. Talent values come from the live game and Blizzard's hotfix notes – updated <b>Dec 7</b>.";
    var hb = $(".horn b"); if (hb && /Dec 4/.test(hb.textContent)) hb.textContent = hb.textContent.replace("Dec 4", "Dec 7");
    $$(".calc-card").forEach(function (a) {
      var m = /c=(\w+)/.exec(a.getAttribute("href") || ""); if (!m) return;
      var d = document.createElement("div"); d.className = "calc-card pvcard";
      d.innerHTML = a.querySelector("img").outerHTML + "<b>" + a.querySelector("b").textContent + '</b><span class="pvl"><a href="calculator.html?c=' + m[1] + '">Calculator</a><a href="classes/' + m[1] + '.html">Builds</a></span>';
      a.parentNode.replaceChild(d, a);
    });
    var rt = $("#raceH .sec-tog"); if (rt) rt.setAttribute("data-pv", "Show all 10 races");
    var ct = $("#chgH .sec-tog"); if (ct) ct.setAttribute("data-pv", "Show all changes");
    setTimeout(band, 300);
  }

  /* CALCULATOR: tree dots on phones */
  var trees = $("#trees");
  if (trees && $("#share")) {
    var dots = document.createElement("div"); dots.className = "pvdots"; trees.parentNode.insertBefore(dots, trees);
    var draw = function () {
      var kids = Array.prototype.slice.call(trees.children);
      dots.innerHTML = kids.map(function (t, i) { var n = (t.querySelector(".tree-h h2") || {}).textContent || ("Tree " + (i + 1)); return '<button type="button" data-i="' + i + '">' + n.trim() + "</button>"; }).join("");
      $$("button", dots).forEach(function (b) { b.onclick = function () { var t = trees.children[+b.getAttribute("data-i")]; trees.scrollTo({ left: t.offsetLeft - trees.offsetLeft, behavior: "smooth" }); }; });
      mark();
    };
    var mark = function () { var x = trees.scrollLeft, best = 0, d = 1e9; Array.prototype.forEach.call(trees.children, function (t, i) { var dd = Math.abs(t.offsetLeft - trees.offsetLeft - x); if (dd < d) { d = dd; best = i; } }); $$("button", dots).forEach(function (b, i) { b.classList.toggle("on", i === best); }); };
    trees.addEventListener("scroll", function () { requestAnimationFrame(mark); }, { passive: true });
    new MutationObserver(function () { if (dots.children.length !== trees.children.length) draw(); }).observe(trees, { childList: true });
    draw();
  }

  /* PLAY: an empty link loads an example build instead of an empty page */
  if ($("#pempty") && !/[?&]b=[^&]*\d/.test(location.search)) {
    location.replace("play.html?c=warrior&b=03303213131215201-0505013501-&o=2221144455777618999acbbdddddeegiiiiikkkkknnnmoqoooo&ex=1");
  }
  if (/[?&]ex=1/.test(location.search) && $("#plede")) {
    $("#plede").innerHTML += ' <b style="color:var(--gold-soft)">This is an example: Arms Warrior leveling.</b> <a href="calculator.html">Make your own →</a>';
  }
})();
