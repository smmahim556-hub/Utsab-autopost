// সাফল্যের গল্প · পর্ব ৯: পুরোনো কেতলি থেকে কোকা-কোলা. From 'Think and Grow Rich' (owner's book), retold in our own words.
// As the book tells it: an old country doctor drove his horse and buggy to town, went into a drugstore and bargained for a long
// time with the young drug clerk; he brought in an old kettle, a big wooden paddle and a slip of paper with a secret formula;
// the clerk paid him $500, all his savings; the doctor went home happy; the clerk added the missing ingredient, imagination
// (and an idea), and the kettle's drink became Coca-Cola, a world fortune. Hill's point: an idea plus desire and imagination.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const doc = person({ skin: '#f6cfa6', hair: 'short', hairColor: '#eeeeee', outfit: 'coat', cloth: '#455a64', legsColor: '#37474f' });
const clerk = person({ skin: '#f1c28f', hair: 'short', hairColor: '#4e342e', outfit: 'tunic', cloth: '#fafafa', legsColor: '#263238' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const floor = (c = '#8d6e63') => `<rect x="-800" y="1330" width="2680" height="590" fill="${c}" stroke="${O}" stroke-width="6"/>`;
const shelves = `<rect x="-800" width="2680" height="1920" fill="#e8f5e9"/>${[300, 560, 820].map(y => `<rect x="-800" y="${y}" width="2680" height="24" fill="#8d6e63" stroke="${O}" stroke-width="5"/>${Array.from({ length: 26 }, (_, i) => `<rect x="${-760 + i * 102}" y="${y - 110}" width="56" height="110" rx="12" fill="${['#a5d6a7', '#90caf9', '#ffcc80', '#ce93d8'][i % 4]}" stroke="${O}" stroke-width="4"/>`).join('')}`).join('')}${floor('#a1887f')}`;
const counter = `<g transform="translate(540,1330)"><rect x="-1340" y="-230" width="2680" height="230" fill="#6d4c41" stroke="${O}" stroke-width="7"/><rect x="-1340" y="-260" width="2680" height="36" fill="#8d6e63" stroke="${O}" stroke-width="6"/></g>`;
const kettle = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-150 0 Q-170 -190 0 -200 Q170 -190 150 0Z" fill="#78909c" stroke="${O}" stroke-width="7"/><rect x="-60" y="-230" width="120" height="34" rx="12" fill="#607d8b" stroke="${O}" stroke-width="6"/><path d="M-150 -120 Q-250 -150 -230 -40" fill="none" stroke="${O}" stroke-width="12"/><path d="M150 -110 L240 -170" stroke="#607d8b" stroke-width="30" stroke-linecap="round"/><path d="M150 -110 L240 -170" stroke="${O}" stroke-width="6" fill="none"/></g>`;
const paddle = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s}) rotate(-20)"><rect x="-14" y="-300" width="28" height="240" fill="#a1887f" stroke="${O}" stroke-width="5"/><rect x="-40" y="-70" width="80" height="120" rx="30" fill="#bcaaa4" stroke="${O}" stroke-width="5"/></g>`;
const formula = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-150" y="-110" width="300" height="220" fill="#fff8e1" stroke="${O}" stroke-width="6"/>${T(0, -40, 'গোপন সূত্র', 44, '#6d4c41')}${[0, 1, 2].map(i => `<rect x="-110" y="${-5 + i * 32}" width="220" height="12" fill="#bcaaa4"/>`).join('')}</g>`;
const money = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><g class="pop">${[0, 1, 2].map(i => `<rect x="${-110 + i * 12}" y="${-60 - i * 14}" width="220" height="110" rx="10" fill="#81c784" stroke="${O}" stroke-width="5"/>`).join('')}${T(24, -46, '$৫০০', 52, '#1b5e20')}</g></g>`;
const bottle = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-22 -200 L22 -200 L26 -140 Q60 -100 50 0 L-50 0 Q-60 -100 -26 -140Z" fill="#4e2a1e" stroke="${O}" stroke-width="5"/><rect x="-26" y="-222" width="52" height="24" rx="6" fill="#e53935" stroke="${O}" stroke-width="4"/><rect x="-46" y="-90" width="92" height="40" fill="#e53935" stroke="${O}" stroke-width="4"/></g>`;
const town = `<defs>${P.grad('sk', '#bbdefb', '#fffde7')}</defs><rect x="-800" width="2680" height="1920" fill="url(#sk)"/>${P.cloud(200, 260, 1)}${P.cloud(900, 200, .8)}${[-700, -300, 1300, 1650].map((x, i) => `<rect x="${x}" y="${700 + (i % 2) * 80}" width="300" height="${630 - (i % 2) * 80}" fill="${['#ffe0b2', '#d7ccc8'][i % 2]}" stroke="${O}" stroke-width="6"/>`).join('')}<g transform="translate(540,1330)"><rect x="-330" y="-620" width="660" height="620" fill="#c8e6c9" stroke="${O}" stroke-width="7"/><rect x="-360" y="-700" width="720" height="100" fill="#2e7d32" stroke="${O}" stroke-width="6"/>${T(0, -632, 'ওষুধের দোকান', 54, '#fff')}<rect x="-90" y="-300" width="180" height="300" fill="#6d4c41" stroke="${O}" stroke-width="6"/></g>${floor('#bcaaa4')}`;
const horse = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-200" rx="170" ry="80" fill="#8d6e63" stroke="${O}" stroke-width="6"/><path d="M130 -240 L210 -360 L260 -330 L200 -200Z" fill="#8d6e63" stroke="${O}" stroke-width="6"/><circle cx="235" cy="-330" r="6" fill="${O}"/>${[-120, -60, 60, 120].map(lx => `<rect x="${lx - 12}" y="-150" width="24" height="150" fill="#6d4c41" stroke="${O}" stroke-width="5"/>`).join('')}<path d="M-170 -220 q-60 30 -40 100" stroke="#4e342e" stroke-width="16" fill="none"/></g>`;
const buggy = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-160" y="-230" width="260" height="120" rx="14" fill="#37474f" stroke="${O}" stroke-width="6"/>${[-110, 60].map(cx => `<circle cx="${cx}" cy="-70" r="70" fill="none" stroke="${O}" stroke-width="10"/><circle cx="${cx}" cy="-70" r="10" fill="${O}"/>`).join('')}<path d="M100 -180 L300 -200" stroke="${O}" stroke-width="8"/></g>`;

const scenes = [];
scenes.push({ narration: 'অনেক বছর আগের কথা। এক বুড়ো গ্রামের ডাক্তার ঘোড়ার গাড়ি চালিয়ে শহরে এলেন।',
  svg: svg(``, `${town}${buggy(560, 1400, 1)}${horse(930, 1420, .9)}${at(170, 1460, .7, doc('stand', { mouth: 'smile', brows: 'normal', px: 6 }), '')}
${P.label(540, 200, 'শহরে এলেন ডাক্তার', { fill: '#2e7d32', rot: -2, delay: .2, fs: 70 })}`) });
scenes.push({ narration: 'ঘোড়া বেঁধে তিনি ঢুকলেন একটা ওষুধের দোকানে। সেখানে কাজ করতেন এক তরুণ কর্মচারী।',
  svg: svg(``, `${shelves}${counter}${at(270, 1460, .85, doc('point', { mouth: 'smile', brows: 'normal', px: 6 }), '')}${at(820, 1460, .85, clerk('stand', { mouth: 'smile', brows: 'up', px: -6 }), '')}
${P.label(540, 160, 'ওষুধের দোকানে', { fill: '#1b5e20', rot: -2, delay: .2, fs: 72 })}`) });
scenes.push({ narration: 'ডাক্তার নিয়ে এসেছিলেন একটা পুরোনো কেতলি, কাঠের বড় একটা হাতা, আর একটুকরো কাগজ।',
  svg: svg(``, `${shelves}${counter}${kettle(380, 1060, 1.1)}${paddle(640, 1080, 1)}<g class="pop">${formula(840, 960, .9)}</g>
${P.label(540, 160, 'কেতলি আর কাগজ', { fill: '#455a64', rot: -2, delay: .2, fs: 72 })}`) });
scenes.push({ narration: 'কাগজে লেখা ছিল একটা পানীয়ের গোপন সূত্র। ডাক্তার বললেন, এর দাম পাঁচশো ডলার।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#fff8e1"/>${P.rays(540, 760, '#ffe082', .3)}${floor('#a1887f')}${formula(540, 600, 1.5)}
${at(540, 1460, .8, doc('offer', { mouth: 'smile', brows: 'up', px: 0 }), '')}
${P.label(540, 200, 'দাম ৫০০ ডলার', { fill: '#e65100', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'তরুণ কর্মচারী অনেক ভাবলেন। তারপর জীবনের সব জমানো টাকা দিয়ে সেটা কিনে নিলেন।',
  svg: svg(``, `${shelves}${counter}${at(820, 1460, .85, clerk('offer', { mouth: 'grin', brows: 'up', px: -6 }), '')}${at(270, 1460, .85, doc('stand', { mouth: 'smile', brows: 'up', px: 6 }), '')}${money(560, 1000, 1)}
${P.label(540, 160, 'সব জমানো টাকা', { fill: '#1b5e20', rot: -2, delay: .2, fs: 72 })}`) });
scenes.push({ narration: 'ডাক্তার খুশি মনে বাড়ি ফিরলেন। ভাবলেন, পুরোনো কেতলির ভালো দাম পাওয়া গেল।',
  svg: svg(``, `${town}${at(150, 1460, .7, doc('hips', { mouth: 'grin', brows: 'up', px: 6 }), '')}${buggy(560, 1400, 1)}${horse(930, 1420, .9)}
${P.label(540, 200, 'খুশি মনে বাড়ি', { fill: '#2e7d32', rot: -2, delay: .2, fs: 72 })}`) });
scenes.push({ narration: 'কিন্তু কর্মচারী সেই সূত্রের সঙ্গে যোগ করলেন নিজের একটা জিনিস: কল্পনা আর বড় স্বপ্ন।',
  svg: svg(``, `<defs>${P.grad('im', '#ede7f6', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#im)"/>${P.rays(540, 640, '#b39ddb', .3)}${floor('#a1887f')}
${kettle(300, 1300, .9)}${at(700, 1460, .9, clerk('think', { mouth: 'smile', brows: 'think', px: 0 }), '')}<g class="pop">${P.burst(700, 420, 120, '#ffd54f')}${T(700, 440, 'আইডিয়া!', 56, '#4a148c')}</g>
${P.label(540, 160, 'কল্পনা যোগ', { fill: '#6a1b9a', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'সেই কেতলির পানীয়ই একদিন হলো কোকা-কোলা। ছড়িয়ে পড়ল সারা পৃথিবীতে, এল কোটি কোটি টাকা।',
  svg: svg(``, `<defs>${P.grad('wd', '#ffcdd2', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#wd)"/>${P.rays(540, 900, '#ef9a9a', .32)}${floor('#bcaaa4')}
${Array.from({ length: 13 }, (_, i) => `<g class="pop" style="animation-delay:${(i * .07).toFixed(2)}s">${bottle(-580 + i * 190, 1320, .9)}</g>`).join('')}
<g transform="translate(540,760)"><circle r="230" fill="#90caf9" stroke="${O}" stroke-width="7"/><path d="M-120 -120 Q-40 -60 -100 20 Q-20 60 -60 140 M60 -170 Q100 -80 40 -20 Q120 30 90 120" stroke="#66bb6a" stroke-width="40" fill="none" stroke-linecap="round"/></g>
${P.label(540, 200, 'সারা পৃথিবীতে', { fill: '#c62828', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'একই কেতলি, একই সূত্র। পার্থক্য শুধু স্বপ্ন আর কল্পনায়। সাফল্যের এই গল্প এখানেই শেষ।', caption: 'কেতলির গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('f9', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#f9)"/>${P.rays(540, 520, '#ffc93c', .32)}
${kettle(300, 1000, .8)}${at(700, 1420, 1, clerk('stand', { mouth: 'smile', brows: 'normal', px: 0 }), '')}
${P.label(540, 200, 'কেতলির গল্প শেষ', { fill: '#4e342e', rot: -2, delay: .2, fs: 64 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'পুরোনো কেতলির জাদু', series: 'সাফল্যের গল্প · পর্ব ৯', episode: 9, scientist: 'কোকা-কোলা', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'এক বুড়ো ডাক্তার পুরোনো কেতলি আর গোপন সূত্র বেচলেন পাঁচশো ডলারে। তরুণ কর্মচারী তাতে যোগ করলেন কল্পনা, আর জন্ম নিল কোকা-কোলা।' }, scenes);
console.log('ep33:', scenes.length, 'scenes');
