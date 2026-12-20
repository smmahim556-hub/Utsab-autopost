// Owner 2026-12-20 23:11 Dhaka: delete the auto clip reel cut from the 20 Dec Bogura concert live (title 'live').
// Deletes the video ids in IDS (page:video). Writes state/del-videos-probe.json.
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN;
const IDS = (process.env.IDS || '872606492607357:1715503116629162,1276101408920358:1528313259220706').split(',');
const j = async (u, o) => (await fetch(u, o)).json().catch(e => ({ error: e.message }));
(async () => {
  const acc = await j(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`);
  const out = {};
  for (const pv of IDS) {
    const [pg, vid] = pv.split(':'); const tok = (acc.data || []).find(a => a.id === pg)?.access_token;
    out[pv] = tok ? await j(`${G}/${vid}?access_token=${tok}`, { method: 'DELETE' }) : 'no token';
  }
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'del-videos-probe.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
