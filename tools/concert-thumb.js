// Thumbnails for concert videos (owner 2026-12-07: "Concert reels gulateo thum bosao ... boro music video gulateo").
// makeConcertThumb({ frame, hook, wide, crop }, out): frame = a still from the video (jpg); for our reels pass crop = the 1:1
// concert picture inside the reel template (x,y,size in frame pixels) so the cover shows the stage, not our headline strip.
// Vertical 1080x1920 for reels, 1920x1080 for full songs (wide). Headline: the part in quotes white, the rest yellow.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function hookParts(h) {
  h = String(h).trim();
  const m = h.match(/^["“](.+?)["”]\s*[-–—]\s*(.+)$/);
  if (m) return [m[1], m[2]];
  const w = h.split(/\s+/); if (w.length < 3) return [h, ''];
  const k = Math.ceil(w.length / 2); return [w.slice(0, k).join(' '), w.slice(k).join(' ')];
}
function html({ frame, hook, wide, crop, tag = 'লাইভ কনসার্ট' }) {
  const [W, H] = wide ? [1920, 1080] : [1080, 1920];
  const img = 'data:image/jpeg;base64,' + fs.readFileSync(frame).toString('base64');
  const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'assets', 'logo.png')).toString('base64');
  const [a, b] = hookParts(hook);
  // Sharp picture: for a reel the 1:1 stage crop scaled to 1080 wide; for a song the whole frame.
  const pic = crop && crop.w
    // Rectangle (owner's / other templates): full width, keeps its shape, under the pill and logo.
    ? `<div class="pic" style="left:0;top:210px;width:1080px;height:${Math.round(1080 * crop.h / crop.w)}px;background:url(${img}) no-repeat;background-size:${1080 * crop.fw / crop.w}px auto;background-position:${-1080 * crop.x / crop.w}px ${-1080 * crop.y / crop.w}px"></div>`
    : crop
    ? `<div class="pic" style="left:-230px;top:0;width:1540px;height:1540px;background:url(${img}) no-repeat;background-size:${1540 * crop.fw / crop.s}px auto;background-position:${-1540 * crop.x / crop.s}px ${-1540 * crop.y / crop.s}px"></div>`
    : `<div class="pic" style="inset:0;background:url(${img}) center/cover no-repeat"></div>`;
  const fsz = wide ? 104 : 112, len = (a + b).length, scale = len > 46 ? .78 : len > 34 ? .88 : 1;
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Baloo+Da+2:wght@700;800&family=Noto+Serif+Bengali:wght@800;900&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:${W}px;height:${H}px;overflow:hidden;background:#111}
.bg{position:absolute;inset:-60px;background:url(${img}) center/cover;filter:blur(40px) brightness(.55)}
.pic{position:absolute}
.sh{position:absolute;left:0;right:0;bottom:0;height:${wide ? 620 : 900}px;background:linear-gradient(to bottom,rgba(0,0,0,0),rgba(0,0,0,.82) 45%,rgba(0,0,0,.95))}
.pill{position:absolute;left:50px;top:${wide ? 50 : 80}px;background:#e63946;color:#fff;font:800 50px 'Baloo Da 2',sans-serif;padding:14px 40px 8px;border-radius:60px;box-shadow:0 6px 18px rgba(0,0,0,.4);display:flex;gap:16px;align-items:center}
.pill i{width:22px;height:22px;border-radius:50%;background:#fff;display:inline-block;margin-top:-6px}
.logo{position:absolute;right:${wide ? 100 : 46}px;top:${wide ? 50 : 52}px;${wide ? 'width:300px' : 'height:130px'};filter:drop-shadow(0 4px 10px rgba(0,0,0,.5))}
.t{position:absolute;left:56px;right:${wide ? 300 : 56}px;bottom:${wide ? 150 : 210}px;font:900 ${Math.round(fsz * scale)}px/1.22 'Noto Serif Bengali',serif;text-shadow:0 6px 0 rgba(0,0,0,.5)}
.t .a{color:#fff}.t .b{color:#ffd23f}
.ft{position:absolute;left:0;right:0;bottom:0;height:${wide ? 100 : 120}px;background:linear-gradient(90deg,#c62828,#8e1b1b);border-top:10px solid #ffd23f;display:flex;align-items:center;justify-content:center;color:#fff;font:800 ${wide ? 52 : 58}px 'Baloo Da 2',sans-serif}
</style></head><body><div class="bg"></div>${pic}<div class="sh"></div>
<div class="pill"><i></i>${esc(tag)}</div><img class="logo" src="${logo}">
<div class="t"><div class="a">${esc(a)}</div>${b ? `<div class="b">${esc(b)}</div>` : ''}</div>
<div class="ft">www.utsabtv.com</div></body></html>`;
}
async function makeConcertThumb(opts, out, browser) {
  const { chromium } = require('playwright');
  const own = !browser; browser = browser || await chromium.launch();
  const page = await browser.newPage({ viewport: opts.wide ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 } });
  await page.setContent(html(opts), { waitUntil: 'networkidle' }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, type: 'jpeg', quality: 90 });
  await page.close(); if (own) await browser.close();
  return out;
}
// Our reel template (720x1280 on Facebook): the 1:1 concert picture sits at about y 316..1028. Full songs carry our
// animated logo in the picture; the cover's logo sits right on top of it (cutSong: ~14.8% wide, 5.7% from right, 5.4% from top).
const REEL_CROP = { x: 0, y: 318, s: 708, fw: 720 };
// গান-বাজ podcast template (clips.js renderGanbaz): square at 60,642 size 960 of 1080 -> 40,428 size 640 at 720 wide.
const GANBAZ_CROP = { x: 40, y: 428, s: 640, fw: 720 };
module.exports = { makeConcertThumb, REEL_CROP, GANBAZ_CROP, hookParts };

// Make a cover from a local video file and set it as the preferred thumbnail on each posted copy.
// targets: [{ vid, token }]; style: 'reel' (our clips template), 'ganbaz' (podcast template), 'wide' (full landscape song).
async function setCover({ file, hook, tag, style = 'reel', at = .4 }, targets, log = console.log) {
  const { execFileSync } = require('child_process');
  if (process.env.VIDEO_THUMB === '0' || !targets.length) return;
  try {
    const len = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString()) || 20;
    const jpg = `${file}.still.jpg`, cover = `${file}.cover.jpg`;
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String(len * at), '-i', file, '-frames:v', '1', ...(style === 'wide' ? [] : ['-vf', 'scale=720:-2']), '-q:v', '2', jpg]);
    await makeConcertThumb({ frame: jpg, hook, tag, wide: style === 'wide', crop: style === 'wide' ? null : style === 'ganbaz' ? GANBAZ_CROP : REEL_CROP }, cover);
    await new Promise(r => setTimeout(r, 30000));   // fresh uploads may still be processing
    for (const t of targets) {
      const send = async () => {
        const f = new FormData();
        f.append('source', new Blob([fs.readFileSync(cover)], { type: 'image/jpeg' }), 'thumb.jpg');
        f.append('is_preferred', 'true'); f.append('access_token', t.token);
        const b = await (await fetch(`https://graph.facebook.com/v26.0/${t.vid}/thumbnails`, { method: 'POST', body: f })).json();
        if (!b.success) throw new Error(JSON.stringify(b.error || b).slice(0, 160));
      };
      await send().catch(async () => { await new Promise(r => setTimeout(r, 60000)); return send(); })
        .then(() => log(`cover set ${t.vid}`)).catch(e => log(`cover ${t.vid}: ${e.message}`));
    }
  } catch (e) { log(`cover FAILED: ${e.message}`); }
}
module.exports.setCover = setCover;
