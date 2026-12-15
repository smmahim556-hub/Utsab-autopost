// Lists scheduled (unpublished) posts on Utsab TV + Digital to confirm the Victory Day poster is queued. Writes state/bijoy-check-probe.json.
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN;
const PAGES = ['872606492607357', '1276101408920358'];
const j = async u => (await fetch(u)).json().catch(e => ({ error: e.message }));
(async () => {
  const acc = await j(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`);
  const out = {};
  for (const id of PAGES) {
    const tok = (acc.data || []).find(a => a.id === id)?.access_token;
    const r = await j(`${G}/${id}/scheduled_posts?fields=id,message,scheduled_publish_time,created_time&limit=50&access_token=${tok}`);
    out[id] = (r.data || []).filter(p => /বিজয়/.test(p.message || '')).map(p => [p.id, p.scheduled_publish_time, p.created_time, (p.message || '').slice(0, 40)]);
    if (r.error) out[id + ':err'] = r.error.message;
    const ph = await j(`${G}/${id}/published_posts?fields=id,message,created_time&limit=10&access_token=${tok}`);
    out[id + ':recentPublishedBijoy'] = (ph.data || []).filter(p => /বিজয় দিবসের শুভেচ্ছা/.test(p.message || '')).map(p => [p.id, p.created_time]);
  }
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'bijoy-check-probe.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
})();
