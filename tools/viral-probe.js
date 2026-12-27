// Probe (encrypted, repo is public): posts on Utsab TV on the given days with views, to see what went viral.
const fs = require('fs'), { execSync } = require('child_process');
const G = 'https://graph.facebook.com/v26.0', ID = '872606492607357';
const DAYS = (process.env.VDAYS || '2026-11-05,2026-11-06,2026-10-25,2026-10-26,2026-10-13,2026-10-29,2026-11-08,2026-10-08').split(',');
const j = async u => (await fetch(u)).json().catch(e => ({ error: { message: e.message } }));
(async () => {
  const acc = await j(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(process.env.FB_USER_TOKEN)}`);
  const tok = (acc.data || []).find(a => a.id === ID)?.access_token, out = {};
  for (const d of DAYS) {
    const s = Math.floor(Date.parse(d + 'T00:00:00+06:00') / 1000), list = [];
    let u = `${G}/${ID}/published_posts?since=${s}&until=${s + 86400}&limit=100&fields=id,created_time,message,application,attachments{media_type,target{id}},shares,reactions.summary(total_count),comments.summary(total_count)&access_token=${tok}`;
    for (let i = 0; i < 5 && u; i++) { const r = await j(u); if (r.error) { out[d + ':error'] = r.error.message; break; } list.push(...(r.data || [])); u = r.paging?.next; }
    for (const x of list) {
      const r = await j(`${G}/${x.id}/insights?metric=post_media_view,post_clicks&access_token=${tok}`);
      x.v = Object.fromEntries((r.data || []).map(m => [m.name, m.values?.[0]?.value]));
      const a = x.attachments?.data?.[0]; x.type = a?.media_type; x.app = !!x.application; delete x.attachments; delete x.application;
      if (a?.media_type === 'video' && a.target?.id) { const v = await j(`${G}/${a.target.id}?fields=length&access_token=${tok}`); x.len = v.length; }
      x.message = (x.message || '').slice(0, 160);
    }
    out[d] = list.sort((a, b) => (b.v.post_media_view || 0) - (a.v.post_media_view || 0)).slice(0, 12);
  }
  fs.mkdirSync('out', { recursive: true }); fs.writeFileSync('out/v.json', JSON.stringify(out));
  execSync('openssl rand -hex 32 > out/k && openssl enc -aes-256-cbc -pbkdf2 -salt -in out/v.json -out preview/viral.enc -pass file:out/k && openssl pkeyutl -encrypt -pubin -inkey tools/assets/vc-local-pub.pem -pkeyopt rsa_padding_mode:oaep -in out/k -out preview/viral.key');
  fs.writeFileSync('state/viral-probe.json', JSON.stringify({ at: new Date().toISOString(), days: Object.fromEntries(Object.entries(out).map(([k, v]) => [k, Array.isArray(v) ? v.length : v])) }, null, 1));
})();
