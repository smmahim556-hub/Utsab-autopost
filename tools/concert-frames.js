// Probe: grab sample frames from posted concert videos (for designing their thumbnails). Writes preview/thumb/src-<key>-<n>.jpg
// and state/concert-frames-probe.json. Input: FRAMES env = comma list of video ids (Utsab TV page).
const fs = require('fs'), path = require('path'), { execFileSync, execSync } = require('child_process');
try { execSync('which ffmpeg'); } catch { execSync('sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg', { stdio: 'inherit' }); }
const G = 'https://graph.facebook.com/v26.0', PAGE = '872606492607357';
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'state', 'concert-frames-probe.json'), PV = path.join(ROOT, 'preview', 'thumb');
const IDS = (process.env.FRAMES || '2283322205902696,1878973653445853,1000481839800314,1139122502375629,1500532485347486,1464899568431908,2113423989294093,1857950535534337').split(',').filter(Boolean);
(async () => {
  fs.mkdirSync(PV, { recursive: true });
  const acc = await (await fetch(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(process.env.FB_USER_TOKEN)}`)).json();
  const tok = (acc.data || []).find(a => a.id === PAGE).access_token;
  const res = {};
  for (const id of IDS) {
    const v = await (await fetch(`${G}/${id}?fields=source,length,description&access_token=${tok}`)).json();
    if (!v.source) { res[id] = v.error?.message || 'no source'; continue; }
    const mp4 = `/tmp/f-${id}.mp4`;
    fs.writeFileSync(mp4, Buffer.from(await (await fetch(v.source)).arrayBuffer()));
    const dim = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', mp4]).toString().trim();
    res[id] = { length: v.length, dim, frames: [] };
    for (const [n, f] of [[1, .2], [2, .4], [3, .6], [4, .8]]) {
      const jpg = path.join(PV, `src-${id}-${n}.jpg`);
      execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String((v.length || 10) * f), '-i', mp4, '-frames:v', '1', '-q:v', '3', jpg]);
      res[id].frames.push(path.basename(jpg));
    }
  }
  fs.writeFileSync(OUT, JSON.stringify(res, null, 1)); console.log(res);
})().catch(e => { fs.writeFileSync(OUT, JSON.stringify({ fatal: e.message })); console.error(e); process.exit(1); });
