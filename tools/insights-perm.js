// Read-only yes/no check: does FB_USER_TOKEN now have read_insights? Writes only permission NAMES and whether page/post
// insights return data (no numbers, no token details; the repo is public). Output: state/insights-perm-probe.json.
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN;
const j = async u => (await fetch(u)).json().catch(e => ({ error: { message: e.message } }));
(async () => {
  const perms = await j(`${G}/me/permissions?access_token=${encodeURIComponent(T)}`);
  const acc = await j(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`);
  const page = (acc.data || []).find(a => a.id === '872606492607357');
  // Which metrics answer (true/false only, no numbers: the repo is public).
  const test = async (id, tok, m, period) => { const r = await j(`${G}/${id}/insights?metric=${m}${period ? `&period=${period}` : ''}&access_token=${tok}`); return r.error ? String(r.error.message || '').slice(0, 90) : !!(r.data && r.data.length); };
  const pageM = {}, postM = {};
  if (page) {
    for (const m of ['page_media_view', 'page_total_media_view_unique', 'page_impressions_unique', 'page_follows', 'page_daily_follows_unique', 'page_daily_unfollows_unique', 'page_post_engagements', 'page_views_total', 'page_fans'])
      pageM[m] = await test(page.id, page.access_token, m, 'day');
    const pp = await j(`${G}/${page.id}/published_posts?limit=1&fields=id&access_token=${page.access_token}`);
    const pid = pp.data?.[0]?.id;
    if (pid) for (const m of ['post_media_view', 'post_total_media_view_unique', 'post_impressions_unique', 'post_clicks', 'post_reactions_by_type_total'])
      postM[m] = await test(pid, page.access_token, m, '');
  }
  const out = {
    granted: (perms.data || []).filter(p => p.status === 'granted').map(p => p.permission),
    pageCount: (acc.data || []).length, pageM, postM,
  };
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'insights-perm-probe.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out));
})();
