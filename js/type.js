/* Talentsmith type-size preview (owner Dec 9: "bigger where it helps reading, same size for the same kind of text").
   Preview only: loaded by js/thanks.js when tsPreview is set. Six groups, each approved on its own in the Desk, separately for phone (≤700 px) and PC:
   desc 17 (same as main reading text) · notes 15.5 · buttons 15.5 · menu 15.5 · tags 13 / small labels 14 · footer 14.5 */
(function () {
  "use strict";
  var H = "html.tpv ";
  var G = {
    desc: [
      ".stack>a.card>p:not(.split), .card>div>p, .sg-why .card>p, ul.sg-tl>li>p, .sg-bars .sg-bar>p, .now .mid>p, ul>li>p, details.help>p, .n>ul>li, .wl ul>li, a.horn>span, a.horn>span>i, a.horn>span>b {font-size:17px;line-height:1.5}"
    ],
    notes: [
      "p.old, .bgrp .stack>p.old, details.bsec>p.old, .cols2 p.old, p.crumb, p.stamp, p.how, ul.why .tip, .pick .score, .pick>details>summary, span.cnt, .bgrp>summary>span.old, span.bh, p.empty, .sg-rc>p.old, .cmp-key>span, details>summary>time, p.note, .bar>p.pvready, .wl p {font-size:15.5px}"
    ],
    buttons: [
      ".wrap>p>a.btn {padding-left:11px;padding-right:11px}",
      "@phone .act {grid-template-columns:minmax(0,1fr) minmax(0,.7fr) minmax(0,1.2fr) minmax(0,1fr) 46px}",
      ".act>#presetBtn {white-space:nowrap;padding-left:6px;padding-right:6px}",
      ".act>.btn, .act>a.btn, p.bact .btn, p.bact button, p.bpair .btn, p.cmp-act .btn, .wrap>p>a.btn, details.help>summary, .tsp .tabs>button, .tp-top .seg>button, .tpills>button, .tree-h>span {font-size:15.5px}"
    ],
    menu: [
      "header nav>a:not([href$='#picker']), header nav>a[href$='#picker']::after {font-size:15.5px}",
      "@pc header nav>a[href$='#picker'] {font-size:15.5px}"
    ],
    tags: [
      "span.tag, b.tg {font-size:13px}",
      ".oblab, .step-lbl, .pick .rank, .sg-rh>span, .tsp .lv, .ob small, li>span.nm>small, .sg-st small, li>b>small, span.rr>i, .tree-h em, .tree-h button, .cmp-cls>button, span.pill {font-size:14px}"
    ],
    footer: [
      "footer p, footer p.fanmade, footer p.ts-own, footer .legal {font-size:14.5px}"
    ]
  };
  // ?tpv=desc,notes-phone,menu-pc : only those groups (and only on that device); default all groups on both
  var MQ = { phone: "(max-width:700px)", pc: "(min-width:701px)" };
  var nav = ""; try { nav = (performance.getEntriesByType("navigation")[0] || {}).name || ""; } catch (e) {}
  var only = ((nav || location.href).match(/[?&]tpv=([a-z,-]+)/) || [])[1]; // pages like the calculator rewrite their address, so read the one they were opened with
  var pick = only ? only.split(",") : null;
  var css = Object.keys(G).map(function (k) {
    var rules = G[k].map(function (r) {
      var pc = r.indexOf("@pc ") === 0, ph = r.indexOf("@phone ") === 0; if (pc) r = r.slice(4); if (ph) r = r.slice(7);
      var sel = r.split("{")[0], dec = r.split("{")[1].replace(/;?}$/, "");
      var out = sel.split(",").map(function (s) { return H + s.trim(); }).join(",") + "{" + dec.split(";").map(function (d) { return d + "!important"; }).join(";") + "}";
      return pc ? "@media (min-width:701px){" + out + "}" : ph ? "@media (max-width:700px){" + out + "}" : out;
    }).join("\n");
    if (!pick || pick.indexOf(k) > -1) return rules;
    return ["phone", "pc"].filter(function (d) { return pick.indexOf(k + "-" + d) > -1; }).map(function (d) { return "@media " + MQ[d] + "{" + rules + "}"; }).join("\n");
  }).join("\n");
  var st = document.createElement("style"); st.id = "pvtype"; st.textContent = css; document.head.appendChild(st);
  document.documentElement.classList.add("tpv");
})();
