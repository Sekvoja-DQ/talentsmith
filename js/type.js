/* Talentsmith type-size preview (owner Dec 9: "bigger where it helps reading, same size for the same kind of text").
   Preview only: loaded by js/thanks.js when tsPreview is set. Scale:
   reading 17 (unchanged) · secondary reading 16 · notes/meta 15 · buttons 15.5 · tags 12.5–13 · footer 14 */
(function () {
  "use strict";
  var H = "html.tpv ";
  var R = [
    /* secondary reading text -> 16 */
    ".stack>a.card>p:not(.split), .card>div>p, .sg-why .card>p, ul.sg-tl>li>p, .sg-bars .sg-bar>p, .now .mid>p, ul>li>p, details.help>p, .n>ul>li, .wl ul>li, a.horn>span {font-size:16px;line-height:1.45}",
    /* notes, explanations, meta lines -> 15 */
    "p.old, .bgrp .stack>p.old, details.bsec>p.old, .cols2 p.old, p.crumb, p.stamp, p.how, ul.why .tip, .pick .score, .pick>details>summary, span.cnt, .bgrp>summary>span.old, span.bh, p.empty, .sg-rc>p.old, .cmp-key>span, details>summary>time, p.note, .bar>p.pvready, .wl p {font-size:15px}",
    "a.horn>span>i, a.horn>span>b {font-size:16px}",
    /* buttons -> 15.5, tabs 15 */
    ".act>#presetBtn {white-space:nowrap;padding-left:6px;padding-right:6px}",
    ".act>.btn, .act>a.btn, p.bact .btn, p.bact button, p.bpair .btn, p.cmp-act .btn, .wrap>p>a.btn, details.help>summary {font-size:15.5px}",
    ".tsp .tabs>button, .tp-top .seg>button, .tpills>button, .tree-h>span {font-size:15px}",
    /* header nav */
    "header nav>a:not([href$='#picker']), header nav>a[href$='#picker']::after {font-size:15px}",
    /* small labels and tags */
    "span.tag, b.tg {font-size:12.5px}",
    ".oblab, .step-lbl, .pick .rank, .sg-rh>span, .tsp .lv {font-size:13px}",
    ".ob small, li>span.nm>small, .sg-st small, li>b>small, span.rr>i, .tree-h em, .tree-h button, .cmp-cls>button {font-size:13.5px}",
    "span.pill {font-size:13.5px}",
    /* footer: one size for all footer text */
    "footer p, footer p.fanmade, footer p.ts-own, footer .legal {font-size:14px}"
  ];
  var css = R.map(function (r) { return r.split("{")[0].split(",").map(function (s) { return H + s.trim(); }).join(",") + "{" + r.split("{")[1].replace(/;?}$/, "").split(";").map(function (d) { return d + "!important"; }).join(";") + "}"; }).join("\n");
  var st = document.createElement("style"); st.id = "pvtype"; st.textContent = css; document.head.appendChild(st);
  document.documentElement.classList.add("tpv");
})();
