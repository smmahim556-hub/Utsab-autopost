// Renders one Bogura concert reel from the saved plan (song 1, reel 1) with the top cut (CB_TOP), to check the live's
// LIVE badge and channel logo are gone. Writes preview/concert-big/check.mp4 + check.png.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
execFileSync('bash', ['-c', 'which ffmpeg || (sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg)'], { stdio: 'inherit' });
const { chromium } = require('playwright');
const { renderClip, ff } = require('../clips');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN;
(async () => {
  const plan = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'state', 'concert-big-plan.json'), 'utf8'));
  const acc = await (await fetch(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`)).json();
  const tok = (acc.data || []).find(a => a.id === (process.env.FB_PAGE_ID || '872606492607357'))?.access_token;
  const v = await (await fetch(`${G}/${plan.drive.slice(3)}?fields=source&access_token=${tok}`)).json();
  const s = plan.songs[Number(process.env.SONG || 0)], r = s.reels[0], W = '/tmp/cbs'; fs.mkdirSync(W, { recursive: true });
  const seg = `${W}/seg.mp4`;
  ff(['-ss', String(s.start + r.start - 1), '-t', String(r.end - r.start + 2), '-i', v.source, '-c', 'copy', seg]);
  const out = path.join(__dirname, '..', 'preview', 'concert-big'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  try { await renderClip(b, seg, { start: 1, end: 1 + r.end - r.start, hook: r.hook, subs: [], top: Number(process.env.CB_TOP || 0.21), tag: 'বিনোদন', foot: 'পুরো গানটি দেখুন উৎসব টিভির পেজে', cut: 0, focus: 'the lead singer' }, '', `${out}/check.mp4`, W, 'chk'); }
  finally { await b.close(); }
  ff(['-ss', '5', '-i', `${out}/check.mp4`, '-frames:v', '1', '-vf', 'scale=540:-2', `${out}/check.png`]);
  console.log('ok');
})().catch(e => { console.error(e); process.exit(1); });
