// সাফল্যের গল্প · পর্ব ২৯: হেলেন কেলার, না দেখে না শুনেও জয়. Retold in our own words from well-known facts: an illness
// before age two left Helen Keller blind and deaf; she grew into an angry, frustrated child; in 1887 teacher Anne Sullivan
// came and spelled words into her hand; at the water pump Helen understood that "w-a-t-e-r" meant the water on her hand.
// She learned to read Braille and to speak, graduated from Radcliffe College in 1904 and spent her life helping others.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const girl = person({ skin: '#f6d2b0', hair: 'long', hairColor: '#8d6e63', outfit: 'robe', cloth: '#f48fb1', legsColor: '#5d4037' });
const helen = person({ skin: '#f6d2b0', hair: 'long', hairColor: '#6d4c41', outfit: 'robe', cloth: '#7e57c2', legsColor: '#4e342e' });
const anne = person({ skin: '#f3c9a0', hair: 'long', hairColor: '#3e2723', outfit: 'robe', cloth: '#37474f', legsColor: '#263238' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const pump = (x, y) => `<g transform="translate(${x},${y})"><rect x="-40" y="-420" width="80" height="420" fill="#607d8b" stroke="${O}" stroke-width="7"/><rect x="40" y="-360" width="110" height="40" fill="#607d8b" stroke="${O}" stroke-width="6"/><path d="M-40 -400 L-160 -470" stroke="${O}" stroke-width="18" stroke-linecap="round"/><rect x="-70" y="-10" width="140" height="30" fill="#455a64" stroke="${O}" stroke-width="6"/></g>`;
const water = (x, y, h) => `<g class="pop"><rect x="${x - 18}" y="${y}" width="36" height="${h}" rx="18" fill="#4fc3f7" stroke="#0277bd" stroke-width="5" opacity=".9"/>${[0, 1, 2].map(i => `<circle cx="${x - 40 + i * 40}" cy="${y + h + 20}" r="12" fill="#4fc3f7" stroke="#0277bd" stroke-width="4"/>`).join('')}</g>`;
const book = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-80" width="240" height="160" rx="10" fill="${c}" stroke="${O}" stroke-width="7"/><line x1="0" y1="-80" x2="0" y2="80" stroke="${O}" stroke-width="6"/>${[-80, -50, 40, 70].map(xx => [-40, 0, 40].map(yy => `<circle cx="${xx}" cy="${yy}" r="9" fill="#fff" stroke="${O}" stroke-width="3"/>`).join('')).join('')}</g>`;
const cap = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-150 0 L0 -60 L150 0 L0 60Z" fill="#212121" stroke="${O}" stroke-width="6"/><rect x="-80" y="10" width="160" height="60" fill="#212121" stroke="${O}" stroke-width="6"/><path d="M120 10 L130 110" stroke="#ffca28" stroke-width="8"/></g>`;

const scenes = [];
scenes.push({ narration: 'দুই বছর বয়সের আগেই এক কঠিন অসুখে ছোট্ট হেলেন কেলার চোখের দেখা আর কানের শোনা দুটোই হারাল।',
  svg: svg(``, `${bg('#cfd8dc', '#90a4ae')}<rect x="-800" width="2680" height="1920" fill="#263238" opacity=".25"/>${at(540, 1460, .75, girl('stand', { mouth: 'frown', brows: 'up', px: 0 }))}<g transform="translate(540,560)"><g class="pop"><rect x="-330" y="-90" width="660" height="180" rx="45" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 24, 'অন্ধকার, নীরব', 70, '#37474f')}</g></g>
${P.label(540, 200, 'ছোট্ট হেলেন', { fill: '#37474f', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'কিছু বলতে না পেরে সে রাগে চিৎকার করত, জিনিসপত্র ছুড়ে ফেলত। কেউ বুঝত না কী করে তাকে শেখাবে।',
  svg: svg(``, `${bg('#ffebee', '#ef9a9a')}<g transform="translate(820,560)"><g class="pop">${P.burst(0, 0, 100, '#ff7043')}${T(0, 34, '!', 110, '#fff')}</g></g><g class="pop">${book(220, 700, .7, '#ffca28')}</g>${at(540, 1460, .85, girl('cheer', { mouth: 'shout', brows: 'angry', px: 0 }))}
${P.label(540, 200, 'রাগী মেয়ে', { fill: '#c62828', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'তারপর ১৮৮৭ সালে এলেন এক শিক্ষিকা, অ্যান সালিভান। তিনি ঠিক করলেন, হাল ছাড়বেন না।',
  svg: svg(``, `<defs>${P.grad('q3', '#fff8e1', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q3)"/>${P.rays(540, 640, '#ffe082', .25)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffe082" stroke="${O}" stroke-width="6"/>${T(540, 400, '১৮৮৭', 96, '#e65100')}${at(360, 1460, .9, anne('offer', { mouth: 'smile', brows: 'normal', px: 4 }))}${at(820, 1460, .65, girl('stand', { mouth: 'hmm', brows: 'normal', px: -4 }))}
${P.label(540, 200, 'শিক্ষিকা অ্যান', { fill: '#4e342e', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'অ্যান হেলেনের হাতের তালুতে আঙুল দিয়ে অক্ষর লিখতেন। কিন্তু হেলেন বুঝত না, এগুলো আসলে শব্দ।',
  svg: svg(``, `${bg('#e8eaf6', '#c5cae9')}${at(340, 1460, .85, anne('offer', { mouth: 'hmm', brows: 'think', px: 4 }))}${at(760, 1460, .7, girl('think', { mouth: 'hmm', brows: 'think', px: -4 }))}<g class="pop">${['ক', 'খ', 'গ', '?'].map((t, i) => `<g transform="translate(${260 + i * 190},${560 - (i % 2) * 70})"><circle r="70" fill="#fff" stroke="${O}" stroke-width="7"/>${T(0, 26, t, 76, '#3949ab')}</g>`).join('')}</g>
${P.label(540, 200, 'হাতে লেখা অক্ষর', { fill: '#3949ab', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'একদিন কলের পানির নিচে হেলেনের হাত ধরে অ্যান লিখলেন, পানি। হঠাৎ হেলেন বুঝে গেল! হাতে যা পড়ছে, তারই নাম পানি।',
  svg: svg(``, `${bg('#e1f5fe', '#a5d6a7')}<g transform="translate(1250,0) scale(-1,1)">${pump(550, 1330)}</g>${water(545, 970, 120)}${at(350, 1460, .75, girl('offer', { mouth: 'o', brows: 'up', px: 6 }))}<g transform="translate(540,520)"><g class="pop">${P.burst(0, 0, 160, '#4fc3f7')}${T(0, 30, 'পানি!', 90, '#01579b')}</g></g>
${P.label(540, 200, 'প্রথম শব্দ', { fill: '#0277bd', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'সেই দিন থেকে শুরু। হেলেন শিখল আঙুল দিয়ে ছুঁয়ে পড়ার ব্রেইল, লিখতে আর এমনকি কথা বলতেও।',
  svg: svg(``, `${bg('#f1f8e9', '#c5e1a5')}<g class="pop">${book(300, 620, 1, '#ef5350')}${book(780, 560, .9, '#42a5f5')}</g>${at(540, 1460, .85, helen('hold', { mouth: 'grin', brows: 'up', px: 0 }, `<g transform="translate(0,-400) scale(.5)">${book(0, 0, 1, '#ffca28')}</g>`))}
${P.label(540, 200, 'পড়া, লেখা, কথা', { fill: '#2e7d32', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: '১৯০৪ সালে তিনি কলেজ থেকে ডিগ্রি নিলেন। তারপর বই লিখে, দেশে দেশে ঘুরে সারাজীবন মানুষের পাশে দাঁড়ালেন।',
  svg: svg(``, `<defs>${P.grad('q7', '#fffde7', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q7)"/>${P.rays(540, 640, '#ffe082', .3)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffe082" stroke="${O}" stroke-width="6"/>${T(540, 400, '১৯০৪', 100, '#e65100')}${at(540, 1460, .9, helen('cheer', { mouth: 'grin', brows: 'up', px: 0 }, cap(0, -790, .9)))}
${P.label(540, 200, 'কলেজ জয়', { fill: '#e65100', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'না দেখে, না শুনেও হেলেন কেলার দেখিয়ে দিলেন, চেষ্টা থাকলে অসম্ভব বলে কিছু নেই। গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, helen('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'অসম্ভব বলে কিছু নেই', { fill: '#4e342e', rot: -2, delay: .2, fs: 66 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'হেলেন কেলার', series: 'সাফল্যের গল্প · পর্ব ২৯', episode: 29, scientist: 'হেলেন কেলার', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'ছোটবেলায় দেখা আর শোনা দুটোই হারিয়েছিলেন হেলেন কেলার। শিক্ষিকা অ্যান সালিভানের হাতে লেখা প্রথম শব্দ "পানি" থেকে শুরু করে তিনি পড়লেন, লিখলেন, কথা বললেন, কলেজ পাস করলেন।' }, scenes);
console.log('ep53:', scenes.length, 'scenes');
