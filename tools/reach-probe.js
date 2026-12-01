// Probe: daily Page-level reach/views for all 4 pages, Oct 1 - now (encrypted for the requester: repo is public).
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const G = 'https://graph.facebook.com/v21.0';
const IDS = ['872606492607357', '1276101408920358', '1406430145892267', '1417588244778601'];
const METRICS = ['page_media_view', 'page_total_media_view_unique', 'page_impressions_unique', 'page_impressions', 'page_post_engagements', 'page_follows', 'page_daily_follows_unique', 'page_views_total', 'page_video_views'];
(async () => {
  const acc = await (await fetch(`${G}/me/accounts?fields=id,name,access_token&limit=100&access_token=${encodeURIComponent(process.env.FB_USER_TOKEN)}`)).json();
  const out = { at: new Date().toISOString(), pages: {} };
  const ranges = [['2026-09-30', '2026-10-31'], ['2026-10-31', '2026-12-01']];
  for (const id of IDS) {
    const p = (acc.data || []).find(a => a.id === id); if (!p) continue;
    const res = { name: p.name, metrics: {} };
    for (const m of METRICS) {
      res.metrics[m] = [];
      for (const [s, u] of ranges) {
        const r = await (await fetch(`${G}/${id}/insights?metric=${m}&period=day&since=${s}&until=${u}&access_token=${p.access_token}`)).json();
        if (r.error) { res.metrics[m] = 'E:' + r.error.message.slice(0, 100); break; }
        for (const d of r.data || []) res.metrics[m].push(...d.values.map(v => [v.end_time.slice(0, 10), v.value]));
      }
    }
    out.pages[id] = res;
  }
  fs.mkdirSync('out', { recursive: true }); fs.writeFileSync('out/reach.json', JSON.stringify(out));
  execSync('openssl rand -hex 32 > out/k && openssl enc -aes-256-cbc -pbkdf2 -salt -in out/reach.json -out preview/reach.enc -pass file:out/k && openssl pkeyutl -encrypt -pubin -inkey tools/assets/vc-local-pub.pem -pkeyopt rsa_padding_mode:oaep -in out/k -out preview/reach.key');
  fs.writeFileSync('state/reach-probe.json', JSON.stringify({ at: out.at, status: Object.fromEntries(Object.entries(out.pages).map(([k, v]) => [k, Object.fromEntries(Object.entries(v.metrics).map(([m, x]) => [m, typeof x === 'string' ? x : x.length]))])) }, null, 1));
})();
