/* Talentsmith small helpers, loaded by js/thanks.js on every page (owner approved Dec 9):
   1 "New since your last visit" on the change log (home + Changes)
   2 "My class only" filter on the Changes page
   4 raid-ready line in the calculator
   (3, the week-one results page, is its own page: vote/week1.html) */
(function () {
  "use strict";
  var HOT = /*HOT*/"Dec 8"/*HOT*/; // newest hotfix date; tools/gen-pages.js rewrites it from the change log
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function get(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var css = ""
    + ".pvnew{display:inline-flex;align-items:center;margin-left:8px;padding:2px 9px;border-radius:999px;background:#6fd08c;color:#0b1a10;font:800 13px/1.3 var(--f-body);letter-spacing:.04em;vertical-align:middle}"
    + ".pvcls{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 16px}"
    + ".pvcls button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:0 12px;border:1px solid var(--edge,#2c3242);border-radius:999px;font:700 15px var(--f-body);color:var(--muted)}"
    + ".pvcls button img{width:20px;height:20px;border-radius:4px}"
    + ".pvcls button[aria-pressed='true']{color:var(--gold-soft);border-color:var(--gold)}"
    + ".pvcls button:focus-visible{outline:2px solid var(--gold);outline-offset:2px}"
    + ".pvcount{margin:-8px 0 14px;color:var(--muted);font-size:15px}"
    + ".pvready{flex:1 1 100%;margin:2px 0 0;font:600 14.5px/1.35 var(--f-body);color:var(--muted)}.pvready b{color:#6fd08c}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* 1 – New since your last visit. The newest entry you saw is remembered when you leave the page;
     next time, entries above it get a green "NEW". First visit: nothing is marked. Test: ?pvnew=2 marks the top 2. */
  var log = $("ol.log");
  if (log) {
    var entries = $$(":scope > li", log), key = function (li) { var t = $("time", li), g = $(".gist", li); return (t ? t.textContent : "") + "|" + (g ? g.textContent.slice(0, 60) : ""); };
    var nav = (performance.getEntriesByType && performance.getEntriesByType("navigation")[0]) || {};
    var seen = get("ts_seenTop"), test = /[?&]pvnew=(\d)/.exec(nav.name || location.search), mark = 0;
    if (test) mark = +test[1];
    else if (seen) { for (var i = 0; i < entries.length; i++) { if (key(entries[i]) === seen) { mark = i; break; } } }
    entries.slice(0, mark).forEach(function (li) { var t = $("summary time", li) || $("time", li); if (t && !li.querySelector(".pvnew")) { var b = document.createElement("span"); b.className = "pvnew"; b.textContent = "NEW"; t.after(b); } });
    var remember = function () { if (entries[0]) set("ts_seenTop", key(entries[0])); };
    addEventListener("pagehide", remember); document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") remember(); });
  }

  /* 2 – My class only (Changes page): your class's lines plus "All classes" lines; remembered */
  if (log && /changes\.html$/.test(location.pathname)) {
    var C = ["warrior", "paladin", "hunter", "rogue", "priest", "shaman", "mage", "warlock", "druid"];
    var bar = document.createElement("div"); bar.className = "pvcls"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Show changes for");
    bar.innerHTML = '<button type="button" data-c="">All</button>' + C.map(function (c) { return '<button type="button" data-c="' + c + '"><img src="img/icons/class-' + c + '.webp" alt="">' + c[0].toUpperCase() + c.slice(1) + "</button>"; }).join("");
    var cnt = document.createElement("p"); cnt.className = "pvcount";
    log.parentNode.insertBefore(bar, log); log.parentNode.insertBefore(cnt, log);
    var apply = function (c) {
      $$("button", bar).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-c") === c); });
      var shown = 0;
      $$(":scope > li", log).forEach(function (li) {
        var any = false;
        $$("ul.items > li", li).forEach(function (it) { var tg = $(".tg", it), mine = !!(tg && tg.classList.contains("c-" + c)), all = !!(tg && /^All classes$/.test(tg.textContent.trim())); var ok = !c || mine || all; it.hidden = !ok; if (mine) any = true; });
        li.hidden = !!c && !any; if (!li.hidden) shown++;
      });
      cnt.textContent = c ? shown + " updates changed " + c[0].toUpperCase() + c.slice(1) + "s." : "";
      set("ts_cls", c);
    };
    bar.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) apply(b.getAttribute("data-c")); });
    apply(get("ts_cls"));
  }

  /* 4 – raid-ready line in the calculator, under the points */
  var sum = $(".bar[aria-label='Build summary']");
  if (sum && !$(".pvready")) {
    var p = document.createElement("p"); p.className = "pvready";
    p.innerHTML = "<b>✓</b> Talent values checked against Blizzard's hotfixes up to <b>" + HOT + "</b>.";
    sum.insertBefore(p, $(".act", sum));
  }
})();
