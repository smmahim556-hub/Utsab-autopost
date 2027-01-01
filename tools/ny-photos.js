// Owner 2027-01-01: realistic New Year creative with broadcast equipment. Gemini image quota is 0, so fetch free-licence
// (CC0 / public domain) photos from Openverse. Saves preview/ny-photos/<q>-<n>.jpg (max 1400px) + state/ny-photos-probe.json.
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const OUT = path.join(__dirname, '..', 'preview', 'ny-photos'); fs.mkdirSync(OUT, { recursive: true });
const Q = (process.env.QUERIES || 'broadcast camera|tv studio camera|news microphone|television studio|control room monitors|fireworks night|studio lights|satellite dish|television camera operator|golden fireworks').split('|');
const PER = Number(process.env.PER || 6);
(async () => {
  const out = { at: new Date().toISOString(), items: [] };
  for (const q of Q) {
    const r = await (await fetch(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&license=cc0,pdm&size=large&page_size=20&mature=false`, { headers: { 'user-agent': 'utsab-autopost/1.0' } })).json().catch(e => ({ error: e.message }));
    if (!r.results) { out.items.push({ q, error: JSON.stringify(r).slice(0, 200) }); continue; }
    let n = 0;
    for (const it of r.results) {
      if (n >= PER) break;
      if ((it.width || 0) < 1000) continue;
      const f = `${q.replace(/\W+/g, '-')}-${n + 1}`;
      try {
        const res = await fetch(it.url, { headers: { 'user-agent': 'utsab-autopost/1.0' }, signal: AbortSignal.timeout(60000) });
        if (!res.ok) continue;
        fs.writeFileSync(`/tmp/${f}`, Buffer.from(await res.arrayBuffer()));
        execSync(`convert "/tmp/${f}[0]" -auto-orient -resize 1400x1400\\> -quality 85 "${OUT}/${f}.jpg"`);
        out.items.push({ q, f: `${f}.jpg`, title: it.title, license: it.license, creator: it.creator, src: it.foreign_landing_url, w: it.width, h: it.height }); n++;
      } catch (e) { }
    }
  }
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'ny-photos-probe.json'), JSON.stringify(out, null, 1));
  console.log(out.items.length);
})();
