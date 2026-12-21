// Grabs stills from a finished live (VIDEO id on the main Page) at a few times into preview/live-frames/ to see the burned-in logos.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN, V = process.env.VIDEO || '1026079236731533';
(async () => {
  execFileSync('bash', ['-c', 'which ffmpeg || (sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg)'], { stdio: 'inherit' });
  const acc = await (await fetch(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`)).json();
  const tok = (acc.data || []).find(a => a.id === (process.env.FB_PAGE_ID || '872606492607357'))?.access_token;
  const v = await (await fetch(`${G}/${V}?fields=source&access_token=${tok}`)).json();
  const dir = path.join(__dirname, '..', 'preview', 'live-frames'); fs.mkdirSync(dir, { recursive: true });
  for (const t of (process.env.TIMES || '800,2700,7000,14200,20000').split(','))
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', t, '-i', v.source, '-frames:v', '1', path.join(dir, `f${t}.png`)]);
  console.log(fs.readdirSync(dir));
})().catch(e => { console.error(e); process.exit(1); });
