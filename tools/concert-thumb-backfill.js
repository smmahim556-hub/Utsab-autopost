// One-off (owner 2026-12-07 'ha'): cover thumbnails on every concert / podcast / sangsad reel and full concert song already posted.
// Sources: state/concert.json done [{video,hook,ids{page:vid}}] and state/concert-big-probe.json posts {key:{kind,hook,ids}}.
// One still per item (ffmpeg seeks the Utsab TV copy's source URL at 40%), one cover, set as preferred on each Page's copy.
// Facebook's app-wide limit (#4) is shared with the live autopost, so each run makes at most MAX calls and stops at the
// first #4. Resumable: progress in state/concert-thumb-probe.json.
const fs = require('fs'), path = require('path'), { execFileSync, execSync } = require('child_process');
try { execSync('which ffmpeg'); } catch { execSync('sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg', { stdio: 'inherit' }); }
const { chromium } = require('playwright');
const { makeConcertThumb, REEL_CROP, GANBAZ_CROP } = require('./concert-thumb');
const ROOT = path.join(__dirname, '..'), G = 'https://graph.facebook.com/v26.0', MAIN = '872606492607357';
const OUT = path.join(ROOT, 'state', 'concert-thumb-probe.json'), MAX = Number(process.env.THUMB_MAX || 80);
let res = {}; try { res = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch {}
const save = () => fs.writeFileSync(OUT, JSON.stringify(res, null, 1));
const items = [];
for (const d of JSON.parse(fs.readFileSync(path.join(ROOT, 'state', 'concert.json'), 'utf8')).done || [])
  if (d && d.ids) items.push({ key: `c:${Object.values(d.ids)[0]}`, hook: d.hook, ids: d.ids, podcast: d.video === '1464481912171733' });
for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(path.join(ROOT, 'state', 'concert-big-probe.json'), 'utf8')).posts || {}))
  if (v.ids) items.push({ key: `b:${k}`, hook: v.hook, ids: v.ids, wide: v.kind === 'song' });
(async () => {
  const acc = await (await fetch(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(process.env.FB_USER_TOKEN)}`)).json();
  const tok = Object.fromEntries((acc.data || []).map(a => [a.id, a.access_token]));
  const browser = await chromium.launch();
  let calls = 0, stop = false;
  const call = async (url, opt) => { calls++; const b = await (await fetch(url, opt)).json().catch(e => ({ error: { message: e.message } })); if (b.error?.code === 4 || /#4\)/.test(b.error?.message || '')) stop = true; return b; };
  for (const it of items) {
    if (stop || calls >= MAX) break;
    const r = res[it.key] = res[it.key] || {};
    const todo = Object.entries(it.ids).filter(([p, v]) => v && r[p] !== 'ok' && !/does not exist|Unsupported|not found/i.test(r[p] || ''));
    if (!todo.length) continue;
    const [sp, sv] = it.ids[MAIN] ? [MAIN, it.ids[MAIN]] : todo[0];
    const v = await call(`${G}/${sv}?fields=source,length,description&access_token=${tok[sp]}`);
    if (!v.source) { r.err = String(v.error?.message || 'no source').slice(0, 120); save(); continue; }
    const jpg = `/tmp/ct-${sv}.jpg`, cover = `/tmp/ct-${sv}-cover.jpg`;
    try {
      execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String((v.length || 20) * .4), '-i', v.source, '-frames:v', '1', '-q:v', '2', jpg], { timeout: 120000 });
      const desc = v.description || '', tag = it.podcast || /#পডকাস্ট/.test(desc) ? 'পডকাস্ট' : /#সংসদ/.test(desc) ? 'সংসদ লাইভ' : 'লাইভ কনসার্ট';
      await makeConcertThumb({ frame: jpg, hook: it.hook || desc.split('\n')[0], wide: it.wide, tag, crop: it.wide ? null : (tag === 'পডকাস্ট' ? GANBAZ_CROP : REEL_CROP) }, cover, browser);
    } catch (e) { r.err = `render: ${e.message}`.slice(0, 160); save(); continue; }
    for (const [pid, vid] of todo) {
      if (stop || calls >= MAX) break;
      if (!tok[pid]) { r[pid] = 'no page token'; continue; }
      const f = new FormData();
      f.append('source', new Blob([fs.readFileSync(cover)], { type: 'image/jpeg' }), 'thumb.jpg');
      f.append('is_preferred', 'true'); f.append('access_token', tok[pid]);
      const b = await call(`${G}/${vid}/thumbnails`, { method: 'POST', body: f });
      r[pid] = b.success ? 'ok' : String(b.error?.message || JSON.stringify(b)).slice(0, 160);
      await new Promise(s => setTimeout(s, 25000));   // spread calls over the run so the live autopost keeps its share
    }
    if (!fs.existsSync(path.join(ROOT, 'preview', 'thumb', 'concert-last.jpg')) || Math.random() < .2) fs.copyFileSync(cover, path.join(ROOT, 'preview', 'thumb', 'concert-last.jpg'));
    save();
  }
  await browser.close();
  const all = items.reduce((n, it) => n + Object.values(it.ids).filter(Boolean).length, 0);
  const ok = Object.values(res).filter(x => typeof x === 'object').reduce((n, r) => n + Object.values(r).filter(s => s === 'ok').length, 0);
  res._summary = { at: new Date().toISOString(), items: items.length, pairs: all, ok, calls, rateLimited: stop };
  save(); console.log(res._summary);
})().catch(e => { res._fatal = e.message; save(); console.error(e); process.exit(1); });
