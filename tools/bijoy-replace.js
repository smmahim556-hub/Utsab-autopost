// Owner 2026-12-16 00:52 Dhaka: wrong poster went up at 00:00 (bijoy-D); he wanted demo #9 (bijoy-I, glass card + fighters).
// Deletes the bijoy-D photos on Utsab TV + Digital and publishes preview/bijoy-I.png now with the same caption.
// Writes state/bijoy-replace-probe.json (no tokens).
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN;
const OLD = { '872606492607357': '122153728197140193', '1276101408920358': '122134592997459930' };
const MSG = `বিজয় দিবসের শুভেচ্ছা 🇧🇩
লাখো শহীদের রক্তে কেনা এই বিজয়। বিজয়ের ৫৫ বছরে সকল বীর শহীদের প্রতি গভীর শ্রদ্ধা, আর সবাইকে উৎসব টিভি পরিবারের পক্ষ থেকে শুভেচ্ছা।

Happy Victory Day, Bangladesh.

#বিজয়দিবস #১৬ডিসেম্বর #VictoryDay #Bangladesh #utsabtv`;
const j = async (u, o) => (await fetch(u, o)).json().catch(e => ({ error: e.message }));
(async () => {
  const acc = await j(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`);
  const img = fs.readFileSync(path.join(__dirname, '..', 'preview', 'bijoy-I.png'));
  const out = {};
  for (const [id, old] of Object.entries(OLD)) {
    const tok = (acc.data || []).find(a => a.id === id)?.access_token;
    if (!tok) { out[id] = 'no token'; continue; }
    const fd = new FormData();
    fd.append('source', new Blob([img], { type: 'image/png' }), 'bijoy.png');
    fd.append('message', MSG);
    fd.append('alt_text_custom', 'মহান বিজয় দিবস ১৬ ডিসেম্বর উপলক্ষে উৎসব টিভির শুভেচ্ছা পোস্টার, লাল সূর্যের সামনে অস্ত্র হাতে মুক্তিযোদ্ধারা');
    fd.append('access_token', tok);
    out[id + ':new'] = await j(`${G}/${id}/photos`, { method: 'POST', body: fd });
    if (out[id + ':new'].id) out[id + ':del'] = await j(`${G}/${old}?access_token=${tok}`, { method: 'DELETE' });
  }
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'bijoy-replace-probe.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
