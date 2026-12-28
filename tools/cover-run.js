// Covers (thumbnails) for every other video on Utsab TV and Utsab TV Digital (owner 2026-12-07 'Okk deo' after the demos):
// the owner's own manual uploads and our auto reels (voice news, GTA, package clips, top 10, weather, prayer, breaking).
// Concert / podcast / sangsad reels and Golpo episodes already get covers in their own pipelines, so they are skipped.
// Runs in clips.yml (every ~30 min): looks at the last HOURS of video posts, newest first, makes a cover from a still at
// 40% (tools/concert-thumb.js makeConcertThumb) and sets it as the preferred thumbnail. Stops at Facebook's #4 limit.
// State: state/cover.json { done: { videoId: 'ok' | 'skip:..' | error } }. COVER=0 turns it off; DRY=1 only renders previews.
const fs = require('fs'), path = require('path'), { execFileSync, execSync } = require('child_process');
try { execSync('which ffmpeg'); } catch { execSync('sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg', { stdio: 'inherit' }); }
const { makeConcertThumb, REEL_CROP } = require('./concert-thumb');
const ROOT = path.join(__dirname, '..'), G = 'https://graph.facebook.com/v26.0';
const MAIN = process.env.FB_PAGE_ID || '872606492607357', DIG = process.env.FB_PAGE_ID_2 || '1276101408920358';
const DRY = process.env.DRY === '1', HOURS = Number(process.env.COVER_HOURS || 72), MAX = Number(process.env.COVER_MAX || 30);
const FILE = path.join(ROOT, 'state', 'cover.json');
let st = {}; try { st = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch {}
st.done = st.done || {};
const save = () => { if (!DRY) fs.writeFileSync(FILE, JSON.stringify(st, null, 1)); };

// Picture area inside each template, in pixels of a 720-wide still (measured on real posts).
const CROPS = {
  manual: { x: 0, y: 369, w: 718, h: 545, fw: 718 },   // owner's own reel template (picture between his headline and footer)
  voice: { x: 44, y: 222, w: 516, h: 400, fw: 720 },   // voice news reel photo
  gta: { x: 0, y: 316, w: 720, h: 536, fw: 720 },
  clip: REEL_CROP,
  breaking: { x: 44, y: 258, w: 628, h: 490, fw: 720 },   // news card photo inside the breaking / top-10 reel slides
  top10: { x: 44, y: 258, w: 628, h: 490, fw: 720 },
  weather: { x: 30, y: 232, w: 660, h: 640, fw: 720 },    // weather card (sun + temperature), without the slide header
};
const TAGS = { manual: 'সংবাদ', voice: 'সর্বশেষ সংবাদ', gta: 'গেমিং খবর', clip: 'সংবাদ', top10: 'শীর্ষ ১০', weather: 'আবহাওয়া', prayer: 'নামাজের সময়', breaking: 'সর্বশেষ সংবাদ', other: 'সংবাদ' };

// Video ids the other pipelines already cover.
const known = new Set();
const ids = o => Object.values(o || {}).forEach(v => v && known.add(String(v)));
try { (JSON.parse(fs.readFileSync(path.join(ROOT, 'state', 'concert.json'), 'utf8')).done || []).forEach(d => d && ids(d.ids)); } catch {}
try { Object.values(JSON.parse(fs.readFileSync(path.join(ROOT, 'state', 'concert-big-probe.json'), 'utf8')).posts || {}).forEach(p => ids(p.ids)); } catch {}
const SKIP = /#LiveConcert|#পডকাস্ট|#সংসদ|উৎসবের গল্প|নতুন পর্ব রোজ|লাইভ কনসার্ট/i;

function kindOf(msg, manual) {
  if (manual) return 'manual';
  if (/^আজকের শীর্ষ ১০/.test(msg)) return 'top10';
  if (/^আজকের আবহাওয়া/.test(msg)) return 'weather';
  if (/^আজকের নামাজের/.test(msg)) return 'prayer';
  if (/^সর্বশেষ সংবাদ:/.test(msg)) return 'breaking';
  if (/#GTA6/.test(msg)) return 'gta';
  if (/পুরো ভিডিও দেখুন প্রথম কমেন্টের লিংকে/.test(msg)) return 'clip';
  if (/বিস্তারিত পড়ুন www\.utsabtv\.com/.test(msg)) return 'voice';
  return 'other';
}
const clean = s => String(s || '').replace(/#\S+/g, '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/\s+/g, ' ').trim();
async function headline(kind, msg) {
  const fixed = { top10: 'আজকের শীর্ষ ১০ সংবাদ', weather: 'আজকের আবহাওয়া', prayer: 'আজকের নামাজের সময়সূচি' }[kind];
  if (fixed) return fixed;
  const lines = String(msg).split('\n').map(clean).filter(Boolean);
  let h = kind === 'breaking' ? (lines[1] || '').replace(/^[০-৯\d]+\.\s*/, '') : lines[0] || '';
  if (h && h.length <= 60) return h;
  const text = clean(msg).slice(0, 700);
  if (!text) return 'উৎসব টিভির খবর';
  try {
    const { gemini } = require('../clips');
    const j = await gemini([{ text: `এটি একটি ফেসবুক নিউজ ভিডিওর ক্যাপশন:\n"""${text}"""\nভিডিওর কভার ছবির জন্য বাংলায় একটি ছোট, নিউজ স্টাইলের শিরোনাম দাও (সর্বোচ্চ ৮ শব্দ, ৪৫ অক্ষরের মধ্যে)। ক্যাপশনে যা নেই তা বানাবে না, কোনো হ্যাশট্যাগ বা ইমোজি নয়। শুধু এই JSON: {"hook":"শিরোনাম"}` }]);
    if (j?.hook) return clean(j.hook);
  } catch {}
  return h.split(' ').reduce((a, w) => (a + ' ' + w).length > 55 ? a : (a + ' ' + w).trim(), '');
}

(async () => {
  if (process.env.COVER === '0' || process.env.VIDEO_THUMB === '0') return console.log('covers off');
  const acc = await (await fetch(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(process.env.FB_USER_TOKEN)}`)).json();
  const tok = Object.fromEntries((acc.data || []).map(a => [a.id, a.access_token]));
  let calls = 1, stop = false, made = 0;
  const call = async (url, opt) => { calls++; const b = await (await fetch(url, opt)).json().catch(e => ({ error: { message: e.message } })); if (b.error?.code === 4 || /#4\)/.test(b.error?.message || '')) stop = true; return b; };
  const since = Math.floor(Date.now() / 1000) - HOURS * 3600;
  const posts = [];
  for (const pid of [MAIN, DIG]) {
    if (!tok[pid]) continue;
    const r = await call(`${G}/${pid}/published_posts?since=${since}&limit=100&fields=id,created_time,message,application,attachments{media_type,target{id}}&access_token=${tok[pid]}`);
    if (r.error) { console.log(`list ${pid}: ${r.error.message}`); continue; }
    for (const p of r.data || []) {
      const a = (p.attachments?.data || [])[0] || {};
      if (a.media_type !== 'video' || !a.target?.id) continue;
      posts.push({ post: p.id, pid, vid: String(a.target.id), at: p.created_time, msg: p.message || '', manual: pid === MAIN && !p.application });
    }
  }
  // Digital copies of the owner's manual posts (mirrorTick) carry the same caption: treat them as manual too.
  const manualMsgs = new Set(posts.filter(p => p.manual && p.msg).map(p => p.msg));
  posts.forEach(p => { if (p.pid === DIG && manualMsgs.has(p.msg)) p.manual = true; });
  posts.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const covers = {};   // caption+kind -> rendered cover, reused for the other Page's copy
  const browser = await require('playwright').chromium.launch();
  try {
    for (const p of posts) {
      if (stop || calls >= MAX) break;
      if (st.done[p.vid] === 'ok' || /^skip/.test(st.done[p.vid] || '') || /does not exist|Unsupported/i.test(st.done[p.vid] || '')) continue;
      if (known.has(p.vid) || SKIP.test(p.msg) || /^🔴/.test(p.msg)) { st.done[p.vid] = 'skip:own'; continue; }
      const kind = kindOf(p.msg, p.manual), key = `${kind}|${p.msg}`;
      if (!covers[key]) {
        const v = await call(`${G}/${p.vid}?fields=source,length,live_status&access_token=${tok[p.pid]}`);
        if (v.live_status) { st.done[p.vid] = 'skip:live'; continue; }
        if (!v.source) { st.done[p.vid] = String(v.error?.message || 'no source').slice(0, 120); continue; }
        const jpg = `/tmp/cv-${p.vid}.jpg`, out = `/tmp/cv-${p.vid}-cover.jpg`;
        try {
          // A still at 40%; if it is (nearly) black, try other points.
          for (const at of [.4, .25, .6, .15, .75]) {
            execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String((v.length || 20) * at), '-i', v.source, '-frames:v', '1', '-vf', "scale='if(gt(iw,ih),iw,720)':-2", '-q:v', '2', jpg], { timeout: 120000 });
            const c = CROPS[kind], cf = c && c.w ? `crop=${c.w}:${c.h}:${c.x}:${c.y},` : c ? `crop=${c.s}:${c.s}:${c.x}:${c.y},` : '';
            let luma = 255; try { luma = execFileSync('ffmpeg', ['-v', 'error', '-i', jpg, '-vf', `${cf}scale=1:1`, '-f', 'rawvideo', '-pix_fmt', 'gray', '-'])[0]; } catch {}
            if (luma > 40) break;
          }
          const [w, h] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', jpg]).toString().trim().split(',').map(Number);
          const wide = w > h * 1.2;
          const hook = await headline(kind, p.msg);
          await makeConcertThumb({ frame: jpg, hook, tag: TAGS[kind], wide, crop: wide ? null : CROPS[kind] || null }, out, browser);
          covers[key] = out;
          console.log(`${kind}${wide ? ' wide' : ''} ${p.vid}: ${hook}`);
          if (DRY) { fs.mkdirSync(path.join(ROOT, 'preview', 'cover'), { recursive: true }); fs.copyFileSync(out, path.join(ROOT, 'preview', 'cover', `${kind}-${p.vid}.jpg`)); }
        } catch (e) { st.done[p.vid] = `render: ${e.message}`.slice(0, 160); continue; }
      }
      if (DRY) continue;
      const f = new FormData();
      f.append('source', new Blob([fs.readFileSync(covers[key])], { type: 'image/jpeg' }), 'thumb.jpg');
      f.append('is_preferred', 'true'); f.append('access_token', tok[p.pid]);
      const b = await call(`${G}/${p.vid}/thumbnails`, { method: 'POST', body: f });
      st.done[p.vid] = b.success ? 'ok' : String(b.error?.message || JSON.stringify(b)).slice(0, 160);
      if (b.success) made++;
      // Follow ask under the owner's own videos on the main Page (owner 2026-12-28: his short own videos bring followers).
      if (b.success && p.manual && p.pid === MAIN && process.env.FOLLOW_COMMENT !== '0' && !stop) {
        const c = new FormData();
        c.append('message', process.env.FOLLOW_TEXT || 'এমন আরও খবর আর ভিডিও সবার আগে পেতে উৎসব টিভি পেজটি ফলো করুন 🔔 https://www.facebook.com/872606492607357');
        c.append('access_token', tok[p.pid]);
        const cr = await call(`${G}/${p.post}/comments`, { method: 'POST', body: c });
        if (cr.error) console.log(`follow comment ${p.post}: ${cr.error.message}`);
      }
      save();
    }
  } finally { await browser.close(); }
  // Keep the state small: forget ids older than the window.
  const keep = new Set(posts.map(p => p.vid));
  if (Object.keys(st.done).length > 600) for (const k of Object.keys(st.done)) if (!keep.has(k)) delete st.done[k];
  st.last = { at: new Date().toISOString(), posts: posts.length, made, calls, rateLimited: stop };
  save();
  console.log(JSON.stringify(st.last));
})().catch(e => { console.error(e); process.exitCode = 1; });
