// One-off (owner 2026-12-07 'shob gulay thum bosaiya deo'): cover thumbnail on every Golpo reel already posted, all 3 Pages.
// Reads state/golpo.json reels {ep: {pageId: videoId}}, renders tools/golpo-thumb.js per episode, sets it as preferred.
// Results in state/golpo-thumb-probe.json (no tokens). Skips pairs already done there, so it can be re-run.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const { makeThumb } = require('./golpo-thumb');
const ROOT = path.join(__dirname, '..'), G = 'https://graph.facebook.com/v26.0';
const OUT = path.join(ROOT, 'state', 'golpo-thumb-probe.json');
let res = {}; try { res = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch {}
const st = JSON.parse(fs.readFileSync(path.join(ROOT, 'state', 'golpo.json'), 'utf8'));
(async () => {
  const acc = await (await fetch(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(process.env.FB_USER_TOKEN)}`)).json();
  const tok = Object.fromEntries((acc.data || []).map(a => [a.id, a.access_token]));
  const browser = await chromium.launch();
  for (const [ep, ids] of Object.entries(st.reels || {})) {
    const dir = path.join(ROOT, 'stories', ep);
    if (!fs.existsSync(path.join(dir, 'plan.json'))) { res[ep] = { error: 'no story dir' }; continue; }
    res[ep] = res[ep] || {};
    const todo = Object.entries(ids).filter(([pid, vid]) => vid && res[ep][pid] !== 'ok');
    if (!todo.length) continue;
    const jpg = `/tmp/thumb-${ep}.jpg`;
    try { await makeThumb(dir, jpg, browser); } catch (e) { res[ep].render = e.message; continue; }
    for (const [pid, vid] of todo) {
      if (!tok[pid]) { res[ep][pid] = 'no page token'; continue; }
      const f = new FormData();
      f.append('source', new Blob([fs.readFileSync(jpg)], { type: 'image/jpeg' }), 'thumb.jpg');
      f.append('is_preferred', 'true'); f.append('access_token', tok[pid]);
      const b = await (await fetch(`${G}/${vid}/thumbnails`, { method: 'POST', body: f })).json().catch(e => ({ error: { message: e.message } }));
      res[ep][pid] = b.success ? 'ok' : String(b.error?.message || JSON.stringify(b)).slice(0, 160);
      await new Promise(r => setTimeout(r, 1500));
    }
    fs.writeFileSync(OUT, JSON.stringify(res, null, 1));
    console.log(ep, JSON.stringify(res[ep]));
  }
  await browser.close();
  fs.mkdirSync(path.join(ROOT, 'preview', 'thumb'), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(res, null, 1));
})().catch(e => { res.fatal = e.message; fs.writeFileSync(OUT, JSON.stringify(res, null, 1)); console.error(e); process.exit(1); });
