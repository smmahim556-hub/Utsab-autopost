// Which Utsab TV videos/reels have the most views (owner 2026-12-07: pin the million-view reels).
// Tries video fields views / post_video_view? and video_insights total_video_views; writes state/views-probe.json.
const fs = require('fs'), G = 'https://graph.facebook.com/v26.0', MAIN = '872606492607357';
(async () => {
  const acc = await (await fetch(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(process.env.FB_USER_TOKEN)}`)).json();
  const tok = (acc.data || []).find(a => a.id === MAIN)?.access_token;
  const out = { tests: {}, videos: [] };
  let url = `${G}/${MAIN}/videos?fields=id,created_time,description,length,permalink_url,views&limit=100&access_token=${tok}`, pages = 0;
  while (url && pages < 400) {
    const r = await (await fetch(url)).json();
    if (r.error) { const m = url.match(/limit=(\d+)/); if (/reduce the amount/.test(r.error.message) && m && +m[1] > 10) { url = url.replace(/limit=\d+/, `limit=${Math.floor(m[1] / 2)}`); continue; } out.err = r.error.message; break; }
    for (const v of r.data || []) out.videos.push({ id: v.id, at: v.created_time, views: v.views, len: Math.round(v.length || 0), d: (v.description || '').split('\n')[0].slice(0, 80), url: v.permalink_url });
    url = r.paging?.next; pages++;
  }
  const top = [...out.videos].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 3);
  for (const v of top) {
    out.tests[v.id] = {};
    for (const q of [`${v.id}/video_insights?metric=total_video_views,total_video_impressions`, `${v.id}?fields=views,post_views,video_insights.metric(total_video_views)`])
      out.tests[v.id][q.split('?')[1]] = await (await fetch(`${G}/${q}&access_token=${tok}`)).json().catch(e => e.message);
  }
  // Reels list too.
  const rr = await (await fetch(`${G}/${MAIN}/video_reels?fields=id,created_time,description,views&limit=50&access_token=${tok}`)).json();
  out.reels = rr.error ? rr.error.message : (rr.data || []).slice(0, 10);
  out.total = out.videos.length; out.withViews = out.videos.filter(v => v.views != null).length;
  out.videos.sort((a, b) => (b.views || 0) - (a.views || 0));
  out.oldest = out.videos.reduce((m, v) => v.at < m ? v.at : m, "9"); out.videos = out.videos.slice(0, 60);
  fs.writeFileSync('state/views-probe.json', JSON.stringify(out, null, 1));
  console.log(out.total, out.withViews, out.err || '');
})();
