// Site check for every run: serves the repo locally and opens every page at 390px.
// Fails on JS errors, console errors, local 404s and horizontal scroll.
// Also checks the winter look: on until Jan 7 2027, nothing winter loads from Jan 8.
// Usage: node tools/check-site.js            (all pages + winter date check)
//        node tools/check-site.js /,/calculator.html?c=rogue   (only these)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const PORT = 8123;
const TABS = Math.max(1, Math.min(4, require('os').cpus().length)); // pages checked at the same time
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.woff2': 'font/woff2' };
const MISSING = '/does-not-exist';

const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404, { 'content-type': 'text/html' }); return r.end(fs.readFileSync(path.join(ROOT, '404.html'))); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  r.end(fs.readFileSync(f));
});

function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap(e => {
    if (e.name.startsWith('.') || ['tools', 'node_modules', 'proto'].includes(e.name)) return [];
    const p = path.join(d, e.name);
    return e.isDirectory() ? walk(p) : p.endsWith('.html') ? [p.slice(ROOT.length).split(path.sep).join('/')] : [];
  });
}

async function run(pages, time) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  if (time) await ctx.clock.install({ time: new Date(time) });
  await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort()); // analytics, APIs, fonts: offline
  const out = [];
  const one = async (u, i) => {
    const pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push('JS ' + e.message));
    pg.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|status of 404/.test(m.text())) errs.push('console ' + m.text()); });
    pg.on('response', r => { if (r.status() >= 400 && r.url().startsWith('http://localhost') && !(u === MISSING && r.url().endsWith(MISSING))) errs.push(r.status() + ' ' + r.url()); });
    let winter = null;
    try {
      await pg.goto(`http://localhost:${PORT}${u}`, { waitUntil: 'load', timeout: 20000 });
      await pg.waitForTimeout(400);
      await pg.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await pg.waitForTimeout(300);
      const [sw, iw] = await pg.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
      if (sw > iw) errs.push(`horizontal scroll ${sw}>${iw}`);
      winter = await pg.evaluate(() => [...document.scripts].some(s => /winter/.test(s.src)) || !!document.querySelector('.wfr,.worb,.rhat,.whw'));
    } catch (e) { errs.push('load ' + e.message); }
    out[i] = { u, errs: [...new Set(errs)], winter };
    await pg.close();
  };
  let next = 0;
  await Promise.all(Array.from({ length: TABS }, async () => { while (next < pages.length) { const i = next++; await one(pages[i], i); } }));
  await browser.close();
  return out;
}

(async () => {
  await new Promise(res => server.listen(PORT, res));
  const arg = (process.argv[2] || '').split(',').filter(Boolean);
  const pages = arg.length ? arg : walk(ROOT).concat([MISSING, '/?preview=on&welcome=1', '/?preview=on&welcome=3&wtest=1', '/calculator.html?c=rogue']);
  let bad = 0;
  for (const r of await run(pages)) if (r.errs.length) { bad++; console.log(r.u + '\n  ' + r.errs.join('\n  ')); }
  console.log(`pages ${pages.length}, with problems ${bad}`);
  if (!arg.length) {
    const sample = ['/', '/calculator.html?c=rogue', '/changes.html', '/builds/index.html', '/classes/rogue.html'];
    const before = await run(sample, '2027-01-07T20:00:00'), after = await run(sample, '2027-01-08T00:30:00');
    const wrong = [...before.filter(r => !r.winter).map(r => 'Jan 7 no winter: ' + r.u), ...after.filter(r => r.winter).map(r => 'Jan 8 still winter: ' + r.u), ...before.concat(after).filter(r => r.errs.length).map(r => r.u + ' ' + r.errs.join('; '))];
    if (Date.now() < new Date(2027, 0, 8).getTime()) { wrong.forEach(w => console.log('WINTER ' + w)); console.log('winter date check ' + (wrong.length ? 'FAILED' : 'ok')); bad += wrong.length; }
  }
  server.close();
  process.exit(bad ? 1 : 0);
})();
