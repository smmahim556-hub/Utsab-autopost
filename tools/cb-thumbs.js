// Read-only: saves the current Facebook thumbnails of the latest published Bogura concert videos on Utsab TV to preview/cb-thumbs/.
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN, M = /বগুড়া/;
const j = async u => (await fetch(u)).json().catch(e => ({ error: e.message }));
(async () => {
  const acc = await j(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`);
  const id = '872606492607357', tok = (acc.data || []).find(a => a.id === id)?.access_token;
  const dir = path.join(__dirname, '..', 'preview', 'cb-thumbs'); fs.mkdirSync(dir, { recursive: true });
  const r = await j(`${G}/${id}/video_reels?fields=id,description,created_time,picture,thumbnails{uri,is_preferred,width,height}&limit=40&access_token=${tok}`);
  const out = { error: r.error, items: [] };
  for (const v of (r.data || []).filter(v => M.test(v.description || '') || /কনসার্ট|গান/.test(v.description || '')).slice(0, 8)) {
    const pref = (v.thumbnails?.data || []).find(t => t.is_preferred) || {};
    const it = { all: (v.thumbnails?.data || []).length, id: v.id, at: v.created_time, desc: (v.description || '').slice(0, 80), n: v.thumbnails?.data?.length, pref: pref.uri ? 1 : 0 };
    for (const [k, u] of [['pic', v.picture], ['pref', pref.uri]]) if (u) { const b = Buffer.from(await (await fetch(u)).arrayBuffer()); fs.writeFileSync(path.join(dir, `${v.id}-${k}.jpg`), b); }
    out.items.push(it);
  }
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'cb-thumbs-probe.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out));
})();
