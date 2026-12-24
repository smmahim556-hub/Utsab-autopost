// Owner 2026-12-24 ("muche na diye thik kore deo"): 8 package-clip reels were cut by mistake from our Bogura concert songs
// (news 'সংবাদ' cover + news caption). Keep them, but give each a concert cover (tag লাইভ কনসার্ট) and a concert caption.
// DRY=1 only renders previews to preview/cb-fix/. Writes state/cb-clipfix-probe.json.
const fs = require('fs'), path = require('path'), { execFileSync, execSync } = require('child_process');
try { execSync('which ffmpeg'); } catch { execSync('sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg', { stdio: 'inherit' }); }
const { makeConcertThumb, REEL_CROP } = require('./concert-thumb');
const G = 'https://graph.facebook.com/v26.0', ROOT = path.join(__dirname, '..'), DRY = process.env.DRY === '1';
const MAIN = '872606492607357', DIG = '1276101408920358';
const IDS = [[MAIN, '1184124921220831'], [DIG, '1182897944191459'], [MAIN, '1131144736623871'], [DIG, '1184012744219446'],
  [MAIN, '1861627758500583'], [DIG, '2685689265191262'], [MAIN, '1490532175843498'], [DIG, '29308359972167184']];
const NAME = 'সবার আগে বাংলাদেশ বিজয় কনসার্ট, বগুড়া', TAGS = '#বিজয়কনসার্ট #বগুড়া #LiveConcert #BanglaSong #utsabtv';
const ASK = 'কনসার্টের কোন গানটা আপনার সবচেয়ে প্রিয়? কমেন্টে লিখুন।';
const OUT = path.join(ROOT, 'state', 'cb-clipfix-probe.json'), PV = path.join(ROOT, 'preview', 'cb-fix');
const j = async (u, o) => (await fetch(u, o)).json().catch(e => ({ error: { message: e.message } }));
(async () => {
  const acc = await j(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(process.env.FB_USER_TOKEN)}`);
  const tok = Object.fromEntries((acc.data || []).map(a => [a.id, a.access_token]));
  let out = {}; try { out = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch {}
  if (out.v !== 3) out.done = {}; out.v = 3; out.errors = {};
  // v2: crop below the live's LIVE badge / channel logo (top ~15% of the picture) and a little off the sides.
  const CROP = { x: 82, y: 470, s: 556, fw: 720 };
  fs.mkdirSync(PV, { recursive: true });
  const save = () => fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
  const browser = await require('playwright').chromium.launch();
  const covers = {};
  try {
    for (const [pid, vid] of IDS) {
      if (out.done[vid] === 'ok' && !DRY) continue;
      const v = await j(`${G}/${vid}?fields=source,length,description&access_token=${tok[pid]}`);
      if (!v.source) { out.errors[vid] = JSON.stringify(v.error || v).slice(0, 200); continue; }
      const hook = String(v.description || '').split('\n')[0].replace(/\s*\|.*$/, '').trim();
      const key = hook;
      if (!covers[key]) {
        const jpg = `/tmp/fx-${vid}.jpg`, cover = path.join(PV, `${vid}.jpg`);
        const c = CROP, cf = `crop=${c.s}:${c.s}:${c.x}:${c.y},`;
        let best = null;
        for (const at of [.3, .5, .7, .2, .85]) {   // skip washed-out (too bright) or dark stills
          execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String((v.length || 30) * at), '-i', v.source, '-frames:v', '1', '-vf', 'scale=720:-2', '-q:v', '2', jpg], { timeout: 120000 });
          let luma = 128; try { luma = execFileSync('ffmpeg', ['-v', 'error', '-i', jpg, '-vf', `${cf}scale=1:1`, '-f', 'rawvideo', '-pix_fmt', 'gray', '-'])[0]; } catch {}
          const d = Math.abs(luma - 110); if (!best || d < best.d) { best = { d, at }; fs.copyFileSync(jpg, jpg + '.best'); }
          if (luma > 50 && luma < 170) break;
        }
        await makeConcertThumb({ frame: jpg + '.best', hook, tag: 'লাইভ কনসার্ট', crop: CROP }, cover, browser);
        covers[key] = cover;
      }
      if (DRY) { out.done[vid] = `dry ${hook}`; continue; }
      const f = new FormData();
      f.append('source', new Blob([fs.readFileSync(covers[key])], { type: 'image/jpeg' }), 'thumb.jpg');
      f.append('is_preferred', 'true'); f.append('access_token', tok[pid]);
      const b = await j(`${G}/${vid}/thumbnails`, { method: 'POST', body: f });
      const d = new FormData(); d.append('description', `${hook} | ${NAME}\n\nপুরো গানটি আমাদের পেজে।\nLive concert on Utsab TV.\n\n${ASK}\n\n${TAGS}`); d.append('access_token', tok[pid]);
      const e = await j(`${G}/${vid}`, { method: 'POST', body: d });
      out.done[vid] = b.success && e.success ? 'ok' : `thumb ${JSON.stringify(b).slice(0, 120)} desc ${JSON.stringify(e).slice(0, 120)}`;
      save();
    }
  } finally { await browser.close(); save(); }
  console.log(JSON.stringify(out));
})();
