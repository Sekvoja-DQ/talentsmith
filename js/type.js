/* Talentsmith type-size preview (owner Dec 9: "bigger where it helps reading, same size for the same kind of text").
   Preview only: loaded by js/thanks.js when tsPreview is set. Six groups, each approved on its own in the Desk:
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
      ".act {grid-template-columns:minmax(0,1fr) minmax(0,.7fr) minmax(0,1.2fr) minmax(0,1fr) 46px}",
      ".act>#presetBtn {white-space:nowrap;padding-left:6px;padding-right:6px}",
      ".act>.btn, .act>a.btn, p.bact .btn, p.bact button, p.bpair .btn, p.cmp-act .btn, .wrap>p>a.btn, details.help>summary, .tsp .tabs>button, .tp-top .seg>button, .tpills>button, .tree-h>span {font-size:15.5px}"
    ],
    menu: [
      "header nav>a:not([href$='#picker']), header nav>a[href$='#picker']::after {font-size:15.5px}"
    ],
    tags: [
      "span.tag, b.tg {font-size:13px}",
      ".oblab, .step-lbl, .pick .rank, .sg-rh>span, .tsp .lv, .ob small, li>span.nm>small, .sg-st small, li>b>small, span.rr>i, .tree-h em, .tree-h button, .cmp-cls>button, span.pill {font-size:14px}"
    ],
    footer: [
      "footer p, footer p.fanmade, footer p.ts-own, footer .legal {font-size:14.5px}"
    ]
  };
  var only = (location.search.match(/[?&]tpv=([a-z,]+)/) || [])[1];
  var css = Object.keys(G).filter(function (k) { return !only || only.split(",").indexOf(k) > -1; }).map(function (k) {
    return G[k].map(function (r) {
      var sel = r.split("{")[0], dec = r.split("{")[1].replace(/;?}$/, "");
      return sel.split(",").map(function (s) { return H + s.trim(); }).join(",") + "{" + dec.split(";").map(function (d) { return d + "!important"; }).join(";") + "}";
    }).join("\n");
  }).join("\n");
  var st = document.createElement("style"); st.id = "pvtype"; st.textContent = css; document.head.appendChild(st);
  document.documentElement.classList.add("tpv");
})();
