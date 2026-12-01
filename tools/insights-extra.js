// Probe: counts for the Golpo + Entertainment pages over INSIGHTS_DAYS (only type, time, video length; no text). Writes state/insights-extra-probe.json.
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v21.0';
const IDS = (process.env.EXTRA_PAGES || '1417588244778601,1406430145892267').split(',');
(async () => {
  const days = Number(process.env.INSIGHTS_DAYS || 32), since = Math.floor(Date.now() / 1000) - days * 86400;
  const acc = await (await fetch(`${G}/me/accounts?fields=id,name,access_token,followers_count&limit=100&access_token=${encodeURIComponent(process.env.FB_USER_TOKEN)}`)).json();
  const out = { at: new Date().toISOString(), pages: {} };
  for (const id of IDS) {
    const p = (acc.data || []).find(a => a.id === id); if (!p) { out.pages[id] = { error: 'not in token' }; continue; }
    const t = p.access_token, get = async u => (await fetch(u)).json();
    const all = async u => { const list = []; for (let i = 0; i < 40 && u; i++) { const r = await get(u); if (r.error) { list.push({ error: r.error.message }); break; } list.push(...(r.data || [])); u = r.paging?.next; } return list; };
    const posts = (await all(`${G}/${id}/published_posts?fields=id,created_time,attachments{media_type,type}&since=${since}&limit=100&access_token=${t}`)).map(x => ({ at: x.created_time, mt: x.attachments?.data?.[0]?.media_type, ty: x.attachments?.data?.[0]?.type, error: x.error }));
    const vids = (await all(`${G}/${id}/videos?fields=id,length,created_time&since=${since}&limit=100&access_token=${t}`)).map(x => ({ at: x.created_time, len: x.length }));
    const reels = (await all(`${G}/${id}/video_reels?fields=id,length,created_time&since=${since}&limit=100&access_token=${t}`)).map(x => ({ at: x.created_time, len: x.length }));
    const fi = await get(`${G}/${id}?fields=followers_count,fan_count&access_token=${t}`);
    out.pages[id] = { name: p.name, followers: fi.followers_count, posts, vids, reels };
  }
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'insights-extra-probe.json'), JSON.stringify(out));
})();
