// Owner 2026-12-16 19:11 Dhaka: delete every post of one news story (match text in MATCH) from the last 2 days on all our pages.
// Writes state/del-news-probe.json (no tokens).
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN;
const MATCH = new RegExp(process.env.MATCH || 'বিজয় দিবসে.*প্রধানমন্ত্রী|প্রধানমন্ত্রী.*বিজয় দিবসে|বঙ্গবন্ধু');
process.env.LIST = '1';
const PAGES = ['872606492607357', '1276101408920358', '1406430145892267', '1417588244778601'];
const j = async (u, o) => (await fetch(u, o)).json().catch(e => ({ error: e.message }));
(async () => {
  const acc = await j(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`);
  const since = Math.floor(Date.now() / 1000) - 2 * 86400, out = {};
  for (const id of PAGES) {
    const tok = (acc.data || []).find(a => a.id === id)?.access_token; if (!tok) { out[id] = 'no token'; continue; }
    let u = `${G}/${id}/published_posts?fields=id,created_time,message&since=${since}&limit=100&access_token=${tok}`, hits = [];
    for (let i = 0; i < 10 && u; i++) { const r = await j(u); hits.push(...(r.data || []).filter(p => MATCH.test(p.message || ''))); u = r.paging?.next; }
    out[id] = [];
    for (const p of hits) out[id].push({ id: p.id, at: p.created_time, msg: (p.message || '').slice(0, 80), del: process.env.LIST ? 'list-only' : await j(`${G}/${p.id}?access_token=${tok}`, { method: 'DELETE' }) });
  }
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'del-news-probe.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
