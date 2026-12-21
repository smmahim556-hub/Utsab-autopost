// Deletes page:post ids in IDS. 2026-12-22: one duplicate scheduled Bogura reel on Entertainment (cancelled run re-posted it).
// Deletes the video ids in IDS (page:video). Writes state/del-videos-probe.json.
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN;
const IDS = (process.env.IDS || '1406430145892267:1406430145892267_122124320853533116').split(',');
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
