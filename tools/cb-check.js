// Lists (read-only) scheduled posts on the 3 Pages whose caption names the Bogura concert. Writes state/cb-check-probe.json.
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN, M = /বগুড়া/;
const j = async u => (await fetch(u)).json().catch(e => ({ error: e.message }));
(async () => {
  const acc = await j(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`);
  const out = {};
  for (const id of ['1406430145892267', '872606492607357', '1276101408920358']) {
    const tok = (acc.data || []).find(a => a.id === id)?.access_token; let u = `${G}/${id}/scheduled_posts?fields=id,message,scheduled_publish_time&limit=100&access_token=${tok}`, l = [];
    for (let i = 0; i < 10 && u; i++) { const r = await j(u); if (r.error) out[id + ":error"] = r.error.message; l.push(...(r.data || [])); u = r.paging?.next; }
    const m = l.filter(p => M.test(p.message || '')).map(p => p.scheduled_publish_time).sort();
    const all = l.filter(p => M.test(p.message || '')); out[id + ":dups"] = all.filter(p => all.filter(q => q.scheduled_publish_time === p.scheduled_publish_time).length > 1).map(p => [p.id, new Date(p.scheduled_publish_time * 1000).toISOString(), (p.message || '').slice(0, 50)]);
    out[id] = { count: m.length, first: m[0] && new Date(m[0] * 1000).toISOString(), last: m.at(-1) && new Date(m.at(-1) * 1000).toISOString() };
  }
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'cb-check-probe.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out));
})();
