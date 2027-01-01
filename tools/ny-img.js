// Owner 2027-01-01: realistic New Year 2027 backgrounds with broadcast equipment (no text in the image; text/logo are added later).
// Tries Gemini image models, writes preview/ny-gen/pN.png and state/ny-img-probe.json (model names + errors only).
const fs = require('fs'), path = require('path');
const K = process.env.GEMINI_API_KEY, B = 'https://generativelanguage.googleapis.com/v1beta';
const OUT = path.join(__dirname, '..', 'preview', 'ny-gen'); fs.mkdirSync(OUT, { recursive: true });
const base = 'Photorealistic, cinematic, high detail, shallow depth of field, professional TV studio photography, portrait 4:5 framing. Absolutely NO text, NO letters, NO numbers, NO logos anywhere in the image. Leave the upper third calm and darker for a headline.';
const P = (process.env.PROMPTS ? JSON.parse(process.env.PROMPTS) : [
  'A professional broadcast TV studio camera with a large zoom lens on a pedestal, in the lower half, glowing red tally light, golden and red bokeh lights and soft New Year celebration sparkles in the dark studio background.',
  'Close-up of a professional news reporter handheld microphone with a blank white square mic flag, held up in the lower half, golden fireworks and warm bokeh blurred behind at night, celebratory mood.',
  'A modern TV news control room at midnight, many glowing monitors showing colorful fireworks, a broadcast mixing desk with illuminated buttons in the foreground lower half, confetti in the air.',
  'A glamorous TV studio set with two studio spotlights beaming light, golden confetti falling, a news desk, deep red and green accent lighting, festive New Year night atmosphere.',
  'A broadcast outside-broadcast van with a satellite dish and a tall transmission tower at night under a sky full of golden fireworks over a city skyline, the van and tower in the lower half.',
]);
const j = async (u, o) => { try { const r = await fetch(u, o); return await r.json(); } catch (e) { return { error: { message: e.message } }; } };
(async () => {
  const out = { at: new Date().toISOString(), tried: [], ok: [] };
  const list = await j(`${B}/models?pageSize=200&key=${K}`);
  const names = (list.models || []).map(m => m.name.replace('models/', ''));
  out.imageModels = names.filter(n => /image|imagen/.test(n));
  const order = [...new Set([...(process.env.MODEL ? [process.env.MODEL] : []), ...out.imageModels.filter(n => /gemini.*image/.test(n)).sort().reverse(), ...out.imageModels.filter(n => /imagen/.test(n)).sort().reverse()])];
  for (let i = 0; i < P.length; i++) {
    const prompt = `${P[i]} ${base}`;
    for (const m of order) {
      let b64;
      if (/imagen/.test(m)) {
        const r = await j(`${B}/models/${m}:predict?key=${K}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ instances: [{ prompt }], parameters: { sampleCount: 1, aspectRatio: '3:4' } }) });
        b64 = r.predictions?.[0]?.bytesBase64Encoded; if (!b64) { out.tried.push([i, m, (r.error?.message || JSON.stringify(r)).slice(0, 160)]); continue; }
      } else {
        const r = await j(`${B}/models/${m}:generateContent?key=${K}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['IMAGE', 'TEXT'], imageConfig: { aspectRatio: '4:5' } } }) });
        b64 = (r.candidates?.[0]?.content?.parts || []).find(p => p.inlineData)?.inlineData?.data; if (!b64) { out.tried.push([i, m, (r.error?.message || JSON.stringify(r)).slice(0, 160)]); continue; }
      }
      fs.writeFileSync(path.join(OUT, `p${i + 1}.png`), Buffer.from(b64, 'base64')); out.ok.push([i + 1, m]); break;
    }
  }
  fs.writeFileSync(path.join(__dirname, '..', 'state', 'ny-img-probe.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
})();
