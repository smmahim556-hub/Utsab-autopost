// Owner 2026-12-15 21:39 Dhaka: post Victory Day poster demo #2 (preview/bijoy-B.png). Scheduled for 00:00 Dhaka 16 Dec on
// Utsab TV + Digital via /photos published=false + scheduled_publish_time. Writes state/bijoy-probe.json (no tokens).
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN;
const PAGES = [process.env.FB_PAGE_ID || '872606492607357', process.env.FB_PAGE_ID_2 || '1276101408920358'];
const AT = Math.floor(Date.parse(process.env.AT || '2026-12-15T18:00:00Z') / 1000);
const MSG = `বিজয় দিবসের শুভেচ্ছা 🇧🇩
লাখো শহীদের রক্তে কেনা এই বিজয়। বিজয়ের ৫৫ বছরে সকল বীর শহীদের প্রতি গভীর শ্রদ্ধা, আর সবাইকে উৎসব টিভি পরিবারের পক্ষ থেকে শুভেচ্ছা।

Happy Victory Day, Bangladesh.

#বিজয়দিবস #১৬ডিসেম্বর #VictoryDay #Bangladesh #utsabtv`;
const j = async (u, o) => (await fetch(u, o)).json().catch(e => ({ error: e.message }));
(async () => {
  const acc = await j(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`);
  const img = fs.readFileSync(path.join(__dirname, '..', 'preview', process.env.IMG || 'bijoy-D.png'));
  const out = { at: new Date(AT * 1000).toISOString() };
  for (const id of PAGES) {
    const tok = (acc.data || []).find(a => a.id === id)?.access_token;
    if (!tok) { out[id] = 'no token'; continue; }
    const fd = new FormData();
    fd.append('source', new Blob([img], { type: 'image/png' }), 'bijoy.png');
    fd.append('message', MSG);
    fd.append('published', 'false');
    fd.append('scheduled_publish_time', String(AT));
    fd.append('alt_text_custom', 'মহান বিজয় দিবস ১৬ ডিসেম্বর উপলক্ষে উৎসব টিভির শুভেচ্ছা পোস্টার, লাল-সবুজ পতাকা আর জাতীয় স্মৃতিসৌধ');
    fd.append('access_token', tok);
    out[id] = await j(`${G}/${id}/photos`, { method: 'POST', body: fd });
    const pid = out[id].post_id || out[id].id;
    if (pid) out[id + ':check'] = await j(`${G}/${out[id].post_id || pid}?fields=id,is_published,scheduled_publish_time&access_token=${tok}`);
  }
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'bijoy-probe.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
