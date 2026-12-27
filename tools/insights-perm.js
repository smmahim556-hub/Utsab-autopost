// Read-only yes/no check: does FB_USER_TOKEN now have read_insights? Writes only permission NAMES and whether page/post
// insights return data (no numbers, no token details; the repo is public). Output: state/insights-perm-probe.json.
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN;
const j = async u => (await fetch(u)).json().catch(e => ({ error: { message: e.message } }));
(async () => {
  const perms = await j(`${G}/me/permissions?access_token=${encodeURIComponent(T)}`);
  const acc = await j(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`);
  const page = (acc.data || []).find(a => a.id === '872606492607357');
  const ins = page ? await j(`${G}/${page.id}/insights?metric=page_impressions_unique&period=day&access_token=${page.access_token}`) : {};
  const out = {
    granted: (perms.data || []).filter(p => p.status === 'granted').map(p => p.permission),
    pageCount: (acc.data || []).length,
    pageInsightsOK: !!(ins.data && ins.data.length && ins.data[0].values?.length),
    pageInsightsError: ins.error ? String(ins.error.message || '').slice(0, 160) : null,
  };
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'insights-perm-probe.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out));
})();
