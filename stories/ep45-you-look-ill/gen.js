// সাফল্যের গল্প · পর্ব ২১: "তোমাকে অসুস্থ দেখাচ্ছে". From the owner's book list (Think and Grow Rich, fear of ill health),
// retold in our own words. Hill describes an experiment: acquaintances agreed to tell a healthy man, one after another,
// that he looked ill. He laughed at the first, was unsure after the second, and after the third went home feeling sick.
// Hill's point: repeated suggestion shapes how we feel; guard what you let into your mind.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const man = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#5d4037', outfit: 'coat', cloth: '#1565c0', legsColor: '#263238' });
const fr = i => person({ skin: ['#e8b98e', '#f6d2b0', '#c68642'][i % 3], hair: ['short', 'bald', 'short'][i % 3], hairColor: ['#212121', '#9e9e9e', '#3e2723'][i % 3], outfit: 'coat', cloth: ['#6d4c41', '#2e7d32', '#6a1b9a'][i % 3], legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const say = (x, y, t, c = '#c62828') => `<g transform="translate(${x},${y})"><g class="pop"><rect x="-330" y="-90" width="660" height="180" rx="45" fill="#fff" stroke="${O}" stroke-width="8"/><path d="M-60 86 L-110 170 L20 86Z" fill="#fff" stroke="${O}" stroke-width="8" stroke-linejoin="round"/><rect x="-80" y="74" width="110" height="16" fill="#fff"/>${T(0, 22, t, 58, c)}</g></g>`;
const meter = (x, y, v, c) => `<g transform="translate(${x},${y})"><rect x="-200" y="-40" width="400" height="80" rx="40" fill="#fff" stroke="${O}" stroke-width="7"/><rect x="-190" y="-30" width="${380 * v}" height="60" rx="30" fill="${c}"/></g>`;

const scenes = [];
scenes.push({ narration: 'নেপোলিয়ন হিল একটা অদ্ভুত পরীক্ষার কথা লিখেছেন। একজন একদম সুস্থ মানুষ, হাসিখুশি মনে কাজে যাচ্ছেন।',
  svg: svg(``, `${bg('#e3f2fd', '#a5d6a7')}<circle cx="860" cy="420" r="110" fill="#ffd54f" stroke="${O}" stroke-width="7"/>${at(540, 1460, .9, man('hips', { mouth: 'grin', brows: 'up', px: 0 }))}${meter(540, 640, .95, '#43a047')}
${P.label(540, 200, 'একদম সুস্থ', { fill: '#2e7d32', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'কয়েকজন পরিচিত আগে থেকে ঠিক করে রাখলেন, একে একে তাঁকে বলবেন, তোমাকে অসুস্থ দেখাচ্ছে।',
  svg: svg(``, `${bg('#fff8e1', '#ffcc80')}${[220, 540, 860].map((x, i) => `<g class="pop" style="animation-delay:${i * .15}s">${at(x, 1460, .7, fr(i)('think', { mouth: 'grin', brows: 'think', px: 0 }))}</g>`).join('')}
${P.label(540, 200, 'গোপন পরিকল্পনা', { fill: '#e65100', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'প্রথম জন বললেন, কী হয়েছে তোমার? অসুস্থ দেখাচ্ছে। লোকটি হেসে উড়িয়ে দিলেন।',
  svg: svg(``, `${bg('#e8f5e9', '#a5d6a7')}${say(540, 520, 'অসুস্থ দেখাচ্ছে!')}${at(260, 1460, .8, fr(0)('point', { mouth: 'o', brows: 'up', px: 8 }))}${at(800, 1460, .85, man('stand', { mouth: 'grin', brows: 'normal', px: -8 }))}
${P.label(540, 200, 'প্রথম জন', { fill: '#2e7d32', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'দ্বিতীয় জন একই কথা বললেন। এবার লোকটি একটু থমকে গেলেন।',
  svg: svg(``, `${bg('#fffde7', '#fff59d')}${say(540, 520, 'শরীর খারাপ নাকি?')}${at(260, 1460, .8, fr(1)('point', { mouth: 'o', brows: 'up', px: 8 }))}${at(800, 1460, .85, man('think', { mouth: 'hmm', brows: 'think', px: -8 }))}${meter(800, 760, .6, '#fbc02d')}
${P.label(540, 200, 'দ্বিতীয় জন', { fill: '#f57f17', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'তৃতীয় জনের কথা শুনে তিনি সত্যিই দুর্বল বোধ করলেন, আর বাড়ি ফিরে শুয়ে পড়লেন।',
  svg: svg(``, `${bg('#ffebee', '#ef9a9a')}${say(540, 520, 'তুমি তো খুব অসুস্থ!')}${at(260, 1460, .8, fr(2)('point', { mouth: 'o', brows: 'up', px: 8 }))}${at(800, 1460, .85, man('stand', { mouth: 'frown', brows: 'up', px: -8 }))}${meter(800, 760, .2, '#e53935')}
${P.label(540, 200, 'তৃতীয় জন', { fill: '#c62828', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'শরীরে আসলে কোনো রোগ ছিল না। অসুখটা ঢুকেছিল শুধু কথার মধ্য দিয়ে, মনে।',
  svg: svg(``, `${bg('#ede7f6', '#b39ddb')}<g transform="translate(540,580)"><g class="pop">${P.burst(0, 0, 170, '#7e57c2')}${T(0, -6, 'শুধু', 56, '#fff')}${T(0, 66, 'কথা!', 70, '#fff')}</g></g>${at(540, 1460, .9, man('think', { mouth: 'o', brows: 'up', px: 0 }))}
${P.label(540, 200, 'অসুখ ছিল মনে', { fill: '#4527a0', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'হিল বলেন, বারবার শোনা কথা মন মেনে নেয়, আর মন যা মানে, শরীরও তা অনুভব করে।',
  svg: svg(``, `<defs>${P.grad('q7', '#e0f7fa', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q7)"/><rect x="-800" y="1330" width="2680" height="590" fill="#80cbc4" stroke="${O}" stroke-width="6"/>
<g transform="translate(300,600)"><g class="pop"><rect x="-200" y="-100" width="400" height="200" rx="30" fill="#fff" stroke="${O}" stroke-width="7"/>${T(0, 20, 'কথা', 70, '#00695c')}</g></g>${T(540, 630, '→', 110, '#00695c')}<g transform="translate(800,600)"><g class="pop" style="animation-delay:.3s"><rect x="-200" y="-100" width="400" height="200" rx="30" fill="#fff" stroke="${O}" stroke-width="7"/>${T(0, 20, 'মন ও শরীর', 58, '#00695c')}</g></g>${at(540, 1460, .9, man('offer', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'কথার শক্তি', { fill: '#00695c', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'তাই নিজেকে আর অন্যকে ভালো কথা বলুন। তোমাকে অসুস্থ দেখাচ্ছে, সেই গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, man('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'ভালো কথা বলুন', { fill: '#4e342e', rot: -2, delay: .2, fs: 72 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'তোমাকে অসুস্থ দেখাচ্ছে', series: 'সাফল্যের গল্প · পর্ব ২১', episode: 21, scientist: 'নেপোলিয়ন হিল', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'একজন সুস্থ মানুষকে পরপর তিনজন বললেন তাঁকে অসুস্থ দেখাচ্ছে, আর তিনি সত্যিই অসুস্থ বোধ করে বাড়ি ফিরলেন। বারবার শোনা কথার শক্তির গল্প।' }, scenes);
console.log('ep45:', scenes.length, 'scenes');
