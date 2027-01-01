// Owner 2027-01-01: realistic New Year creative with broadcast equipment. Gemini image quota is 0 and Openverse throttles
// runners, so fetch public-domain / CC0 photos from Wikimedia Commons. Saves preview/ny-photos/<q>-<n>.jpg (1400px thumb)
// + state/ny-photos-probe.json (title, licence, author, page).
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'preview', 'ny-photos'); fs.mkdirSync(OUT, { recursive: true });
const Q = (process.env.QUERIES || 'broadcast television camera|studio camera|microphone|television studio|broadcast control room|fireworks|stage lighting|satellite dish|news studio|camera operator').split('|');
const PER = Number(process.env.PER || 6), UA = { 'user-agent': 'UtsabAutopost/1.0 (image probe)' };
const FREE = /^(public domain|pd|cc0|cc-zero)/i;
(async () => {
  const out = { at: new Date().toISOString(), items: [] };
  for (const q of Q) {
    const u = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=40&gsrsearch=${encodeURIComponent(q + ' filetype:bitmap')}&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1400`;
    const r = await (await fetch(u, { headers: UA })).json().catch(e => ({ error: e.message }));
    const pages = Object.values(r.query?.pages || {}).sort((a, b) => a.index - b.index);
    let n = 0, free = 0;
    for (const p of pages) {
      if (n >= PER) break;
      const ii = p.imageinfo?.[0]; if (!ii || ii.width < 1200) continue;
      const lic = ii.extmetadata?.LicenseShortName?.value || ''; if (!FREE.test(lic)) continue; free++;
      const f = `${q.replace(/\W+/g, '-')}-${n + 1}.jpg`;
      try {
        const res = await fetch(ii.thumburl || ii.url, { headers: UA, signal: AbortSignal.timeout(60000) }); if (!res.ok) continue;
        fs.writeFileSync(path.join(OUT, f), Buffer.from(await res.arrayBuffer()));
        out.items.push({ q, f, title: p.title, license: lic, author: (ii.extmetadata?.Artist?.value || '').replace(/<[^>]+>/g, '').slice(0, 80), page: ii.descriptionurl, w: ii.width, h: ii.height }); n++;
      } catch (e) { out.items.push({ q, err: e.message.slice(0, 100) }); }
    }
    out.items.push({ q, results: pages.length, free, saved: n, error: r.error ? JSON.stringify(r.error).slice(0, 150) : undefined });
  }
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'ny-photos-probe.json'), JSON.stringify(out, null, 1));
  console.log(out.items.length);
})();
