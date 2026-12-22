// Owner 2026-12-22 12:56 Dhaka (Bogura concert): the full songs showed two logos (ours + the live's own TV logo). Deletes the
// full-song videos on the 3 Pages. Published ones (time passed) stay deleted (key kept, marked removed, so no re-post);
// still-scheduled ones are dropped from state/concert-big-probe.json so the next concert-big run re-cuts them WITHOUT our
// logo at the same times. Resumable (FB #4 rate limit). Writes state/concert-big-redo-probe.json (no tokens).
const fs = require('fs'), path = require('path');
const G = 'https://graph.facebook.com/v26.0', T = process.env.FB_USER_TOKEN, ROOT = path.join(__dirname, '..');
const P = path.join(ROOT, 'state', 'concert-big-probe.json');
(async () => {
  const st = JSON.parse(fs.readFileSync(P, 'utf8'));
  const acc = await (await fetch(`${G}/me/accounts?fields=id,access_token&limit=100&access_token=${encodeURIComponent(T)}`)).json();
  const tok = id => (acc.data || []).find(a => a.id === id)?.access_token;
  const out = { at: new Date().toISOString(), removed: [], redo: [], errors: {} };
  if (!acc.data) { out.limited = true; out.errors.accounts = JSON.stringify(acc).slice(0, 200); }
  for (const [k, v] of Object.entries(st.posts)) {
    if (out.limited) break;
    if (v.kind !== 'song' || v.removed) continue;
    let ok = true;
    for (const [page, vid] of Object.entries(v.ids || {})) {
      const r = await (await fetch(`${G}/${vid}?access_token=${encodeURIComponent(tok(page))}`, { method: 'DELETE' })).json().catch(e => ({ error: { message: e.message } }));
      if (!r.success && !/does not exist|nonexisting|Unsupported delete/i.test(r.error?.message || '')) { ok = false; out.errors[`${k}:${page}`] = JSON.stringify(r).slice(0, 200); if (r.error?.code === 4) { out.limited = true; break; } }
      else delete v.ids[page];
    }
    if (!ok) continue;
    if (Date.parse(v.at) > Date.now() + 30 * 60e3) { delete st.posts[k]; out.redo.push(k); }
    else { v.removed = true; v.ids = { removed: 'owner 2026-12-22: two logos' }; out.removed.push(k); }
  }
  fs.writeFileSync(P, JSON.stringify(st, null, 1));
  fs.writeFileSync(path.join(ROOT, 'state', 'concert-big-redo-probe.json'), JSON.stringify(out, null, 1));
  console.log(out);
})().catch(e => { console.error(e); process.exit(1); });
