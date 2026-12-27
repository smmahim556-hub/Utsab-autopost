// Probe: daily Page-level reach/views/follows for all 4 pages since Oct 1, plus per-post views on Utsab TV + Digital
// for the last POST_DAYS days (encrypted for the requester: repo is public). Needs read_insights (granted 2026-12-27).
const fs = require('fs'), { execSync } = require('child_process');
const G = 'https://graph.facebook.com/v26.0';
const IDS = ['872606492607357', '1276101408920358', '1406430145892267', '1417588244778601'];
const METRICS = ['page_media_view', 'page_total_media_view_unique', 'page_post_engagements', 'page_follows', 'page_daily_follows_unique', 'page_daily_unfollows_unique', 'page_views_total'];
const POST_DAYS = Number(process.env.POST_DAYS || 14);
const j = async u => (await fetch(u)).json().catch(e => ({ error: { message: e.message } }));
(async () => {
  const acc = await j(`${G}/me/accounts?fields=id,name,access_token&limit=100&access_token=${encodeURIComponent(process.env.FB_USER_TOKEN)}`);
  const out = { at: new Date().toISOString(), pages: {}, posts: {} };
  const day = 864e5, ranges = [];
  for (let s = Date.parse('2026-09-30'); s < Date.now(); s += 30 * day) ranges.push([new Date(s).toISOString().slice(0, 10), new Date(Math.min(s + 30 * day, Date.now() + day)).toISOString().slice(0, 10)]);
  for (const id of IDS) {
    const p = (acc.data || []).find(a => a.id === id); if (!p) continue;
    const res = { name: p.name, metrics: {} };
    for (const m of METRICS) {
      res.metrics[m] = [];
      for (const [s, u] of ranges) {
        const r = await j(`${G}/${id}/insights?metric=${m}&period=day&since=${s}&until=${u}&access_token=${p.access_token}`);
        if (r.error) { res.metrics[m] = 'E:' + String(r.error.message).slice(0, 100); break; }
        for (const d of r.data || []) res.metrics[m].push(...d.values.map(v => [v.end_time.slice(0, 10), v.value]));
      }
    }
    out.pages[id] = res;
    if (id === IDS[0] || id === IDS[1]) {
      const since = Math.floor((Date.now() - POST_DAYS * day) / 1000), list = [];
      let u = `${G}/${id}/published_posts?since=${since}&limit=100&fields=id,created_time,message,application,attachments{media_type,target{id}},shares,reactions.summary(total_count),comments.summary(total_count)&access_token=${p.access_token}`;
      for (let i = 0; i < 20 && u; i++) { const r = await j(u); if (r.error) { out.posts[id + ':error'] = r.error.message; break; } list.push(...(r.data || [])); u = r.paging?.next; }
      for (const x of list) {
        const r = await j(`${G}/${x.id}/insights?metric=post_media_view,post_total_media_view_unique,post_clicks&access_token=${p.access_token}`);
        x.ins = Object.fromEntries((r.data || []).map(m => [m.name, m.values?.[0]?.value]));
        const a = x.attachments?.data?.[0];
        if (a?.media_type === 'video' && a.target?.id) {
          const v = await j(`${G}/${a.target.id}?fields=length,video_insights.metric(total_video_views,total_video_avg_time_watched,total_video_views_unique)&access_token=${p.access_token}`);
          x.vid = { len: v.length, ins: Object.fromEntries((v.video_insights?.data || []).map(m => [m.name, m.values?.[0]?.value])) };
        }
        x.message = (x.message || '').slice(0, 200);
      }
      out.posts[id] = list;
    }
  }
  fs.mkdirSync('out', { recursive: true }); fs.writeFileSync('out/reach.json', JSON.stringify(out));
  execSync('openssl rand -hex 32 > out/k && openssl enc -aes-256-cbc -pbkdf2 -salt -in out/reach.json -out preview/reach.enc -pass file:out/k && openssl pkeyutl -encrypt -pubin -inkey tools/assets/vc-local-pub.pem -pkeyopt rsa_padding_mode:oaep -in out/k -out preview/reach.key');
  fs.writeFileSync('state/reach-probe.json', JSON.stringify({ at: out.at, posts: Object.fromEntries(Object.entries(out.posts).map(([k, v]) => [k, Array.isArray(v) ? v.length : v])), status: Object.fromEntries(Object.entries(out.pages).map(([k, v]) => [k, Object.fromEntries(Object.entries(v.metrics).map(([m, x]) => [m, typeof x === 'string' ? x : x.length]))])) }, null, 1));
})();
