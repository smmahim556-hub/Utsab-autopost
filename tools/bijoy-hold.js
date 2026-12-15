// Owner 2026-12-15 22:29 Dhaka: hold the scheduled Victory Day poster. Deletes the two scheduled (unpublished) posts made by
// tools/bijoy-post.js on Utsab TV + Digital; re-run bijoy-post.js later to schedule again. Writes state/bijoy-hold-probe.json.
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN;
const PAGES = ['872606492607357', '1276101408920358'];
const j = async (u, o) => (await fetch(u, o)).json().catch(e => ({ error: e.message }));
(async () => {
  const acc = await j(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`);
  const out = {};
  for (const id of PAGES) {
    const tok = (acc.data || []).find(a => a.id === id)?.access_token;
    const r = await j(`${G}/${id}/scheduled_posts?fields=id,message,scheduled_publish_time&limit=50&access_token=${tok}`);
    out[id] = [];
    for (const p of (r.data || []).filter(p => /বিজয় দিবসের শুভেচ্ছা/.test(p.message || '')))
      out[id].push([p.id, await j(`${G}/${p.id}?access_token=${tok}`, { method: 'DELETE' })]);
    const after = await j(`${G}/${id}/scheduled_posts?fields=id,message&limit=50&access_token=${tok}`);
    out[id + ':left'] = (after.data || []).filter(p => /বিজয়/.test(p.message || '')).map(p => p.id);
  }
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'bijoy-hold-probe.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
})();
