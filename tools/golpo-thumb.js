// Cover image for a Golpo episode (owner 2026-12-07: reels show a white first frame in the Page grid, wants a thumbnail that
// draws people in). Renders one scene of stories/<ep>/ with all its animations finished, then our cover layer: series pill,
// logo, big two-colour title, the person's name, red footer. Used by golpo-run.js (uploaded as the preferred thumbnail).
// CLI: node tools/golpo-thumb.js stories/<ep> out.png
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function splitTitle(t) {
  const w = String(t).split(/\s+/);
  if (w.length < 2) return [t, ''];
  let best = 1, diff = 1e9;
  for (let i = 1; i < w.length; i++) { const d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < diff) { diff = d; best = i; } }
  return [w.slice(0, best).join(' '), w.slice(best).join(' ')];
}
function thumbHtml(dir) {
  const pl = JSON.parse(fs.readFileSync(path.join(dir, 'plan.json'), 'utf8'));
  const n = pl.scenes.length;
  const idx = Number.isInteger(pl.thumb) ? pl.thumb : Math.max(1, Math.min(n - 2, Math.floor(n / 2)));
  let svg = fs.readFileSync(path.join(dir, `s${idx}.svg`), 'utf8');
  svg = svg.replace(/<g transform="translate\([^)]*\) rotate\([^)]*\)"><g class="pop"[^>]*><rect[^>]*\/><text[^>]*>[^<]*<\/text><\/g><\/g>/g, '');   // scene label boxes would fight the title
  const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'assets', 'logo.png')).toString('base64');
  const [a, b] = splitTitle(pl.title);
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Baloo+Da+2:wght@700;800&family=Noto+Serif+Bengali:wght@800;900&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:#fff}
#st{position:absolute;left:0;top:0;width:1080px;height:1920px;transform:scale(1.08);transform-origin:50% 38%}#st>svg{width:1080px;height:1920px;display:block}
.sh{position:absolute;left:0;right:0;bottom:0;height:900px;background:linear-gradient(to bottom,rgba(10,20,15,0) 0%,rgba(10,20,15,.78) 38%,rgba(8,16,12,.96) 70%)}
.pill{position:absolute;left:50px;top:80px;background:#e63946;color:#fff;font:800 50px 'Baloo Da 2',sans-serif;padding:14px 40px 8px;border-radius:60px;box-shadow:0 6px 18px rgba(0,0,0,.3)}
.logo{position:absolute;right:46px;top:52px;height:130px;filter:drop-shadow(0 4px 10px rgba(0,0,0,.35))}
.t{position:absolute;left:56px;right:56px;bottom:330px;font:900 138px/1.18 'Noto Serif Bengali',serif;text-shadow:0 8px 0 rgba(0,0,0,.35)}
.t div:first-child{color:#fff}.t div:last-child{color:#ffd23f}
.who{position:absolute;left:60px;bottom:220px;font:800 60px 'Baloo Da 2',sans-serif;color:#a5f3c4}
.ft{position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(90deg,#c62828,#8e1b1b);border-top:10px solid #ffd23f;display:flex;align-items:center;justify-content:center;
  color:#fff;font:800 60px 'Baloo Da 2',sans-serif}
</style></head><body><div id="st">${svg}</div><div class="sh"></div>
<div class="pill">${esc(pl.series)}</div><img class="logo" src="${logo}">
<div class="t"><div>${esc(a)}</div>${b ? `<div>${esc(b)}</div>` : ''}</div>
<div class="who">${esc(pl.scientist || '')}</div><div class="ft">উৎসবের গল্প · ফলো করুন</div></body></html>`;
}
async function makeThumb(dir, out, browser) {
  const { chromium } = require('playwright');
  const own = !browser; browser = browser || await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.setContent(thumbHtml(dir), { waitUntil: 'networkidle' }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => document.getAnimations().forEach(a => { a.pause(); a.currentTime = 1e6; }));
  await page.screenshot({ path: out, type: out.endsWith('.jpg') ? 'jpeg' : 'png', ...(out.endsWith('.jpg') ? { quality: 90 } : {}) });
  await page.close(); if (own) await browser.close();
  return out;
}
module.exports = { makeThumb };
if (require.main === module) makeThumb(path.resolve(process.argv[2]), path.resolve(process.argv[3])).then(o => console.log(o)).catch(e => { console.error(e); process.exit(1); });
