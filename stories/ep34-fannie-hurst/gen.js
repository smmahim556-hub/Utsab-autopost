// সাফল্যের গল্প · পর্ব ১০: ৩৬ বার প্রত্যাখ্যাত লেখিকা ফ্যানি হার্স্ট. From 'Think and Grow Rich' (owner's book), retold in our own words.
// As the book tells it: Fannie Hurst came to New York (1915) to turn her writing into riches; for four years she lived on
// little and wrote; one magazine (the Saturday Evening Post) sent back her stories thirty-six times before taking one; she
// did not quit; once it accepted her, fame and fortune followed: books, films, money. Hill's point: persistence beats defeat.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const fan = person({ skin: '#f6d2b0', hair: 'long', hairColor: '#4e342e', outfit: 'robe', cloth: '#ad1457', legsColor: '#4a148c' });
const ed = person({ skin: '#f1c28f', hair: 'bald', hairColor: '#757575', outfit: 'coat', cloth: '#37474f', legsColor: '#263238' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const floor = (c = '#8d6e63') => `<rect x="-800" y="1330" width="2680" height="590" fill="${c}" stroke="${O}" stroke-width="6"/>`;
const city = `<defs>${P.grad('ny', '#90caf9', '#e3f2fd')}</defs><rect x="-800" width="2680" height="1920" fill="url(#ny)"/>${Array.from({ length: 14 }, (_, i) => { const h = 420 + (i * 137) % 520, x = -780 + i * 195; return `<rect x="${x}" y="${1330 - h}" width="170" height="${h}" fill="${['#78909c', '#90a4ae', '#607d8b'][i % 3]}" stroke="${O}" stroke-width="5"/>${Array.from({ length: Math.floor(h / 110) }, (_, j) => `<rect x="${x + 30}" y="${1330 - h + 30 + j * 110}" width="40" height="50" fill="#fff59d"/><rect x="${x + 100}" y="${1330 - h + 30 + j * 110}" width="40" height="50" fill="#fff59d"/>`).join('')}`; }).join('')}${floor('#9e9e9e')}`;
const room = `<rect x="-800" width="2680" height="1920" fill="#efebe9"/><rect x="380" y="300" width="320" height="380" fill="#263238" stroke="${O}" stroke-width="7"/><circle cx="600" cy="400" r="40" fill="#fff9c4"/>${floor('#a1887f')}`;
const desk = `<g transform="translate(540,1330)"><rect x="-1340" y="-260" width="2680" height="40" fill="#8d6e63" stroke="${O}" stroke-width="6"/><rect x="-300" y="-220" width="600" height="220" fill="#6d4c41" stroke="${O}" stroke-width="6"/></g>`;
const typewriter = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-90" width="300" height="90" rx="16" fill="#37474f" stroke="${O}" stroke-width="6"/><rect x="-110" y="-210" width="220" height="130" fill="#fff" stroke="${O}" stroke-width="5"/>${[0, 1, 2].map(i => `<rect x="-80" y="${-180 + i * 30}" width="160" height="10" fill="#bdbdbd"/>`).join('')}</g>`;
const letter = (x, y, r = 0, d = 0) => `<g transform="translate(${x},${y}) rotate(${r})"><g class="pop" style="animation-delay:${d}s"><rect x="-90" y="-60" width="180" height="120" fill="#fff" stroke="${O}" stroke-width="5"/><path d="M-90 -60 L0 10 L90 -60" fill="none" stroke="${O}" stroke-width="5"/>${T(0, 50, 'না', 40, '#c62828')}</g></g>`;
const pile = n => Array.from({ length: n }, (_, i) => letter(-560 + (i * 173) % 2200, 1500 + (i * 61) % 300, (i * 37) % 50 - 25, (i * .05).toFixed(2))).join('');
const book = (x, y, c, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-110" width="160" height="220" rx="8" fill="${c}" stroke="${O}" stroke-width="6"/><rect x="-60" y="-80" width="120" height="16" fill="#fff"/></g>`;
const film = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-140" y="-80" width="280" height="160" rx="12" fill="#212121" stroke="${O}" stroke-width="6"/>${[-100, -40, 20, 80].map(fx => `<rect x="${fx}" y="-70" width="24" height="18" fill="#fff"/><rect x="${fx}" y="52" width="24" height="18" fill="#fff"/>`).join('')}${T(0, 20, 'সিনেমা', 40, '#ffd54f')}</g>`;

const scenes = [];
scenes.push({ narration: 'আমেরিকার এক তরুণী, ফ্যানি হার্স্ট। স্বপ্ন একটাই, লেখক হবেন। লেখা দিয়েই জীবন গড়বেন।',
  svg: svg(``, `<defs>${P.grad('f1', '#fce4ec', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#f1)"/>${P.rays(540, 700, '#f8bbd0', .3)}${floor('#bcaaa4')}
${at(540, 1460, .95, fan('stand', { mouth: 'smile', brows: 'up', px: 0 }), '')}
${P.label(540, 200, 'লেখক হওয়ার স্বপ্ন', { fill: '#ad1457', rot: -2, delay: .2, fs: 70 })}`) });
scenes.push({ narration: 'সেই স্বপ্ন নিয়ে তিনি চলে এলেন বড় শহর নিউইয়র্কে।',
  svg: svg(``, `${city}${at(540, 1460, .8, fan('point', { mouth: 'grin', brows: 'up', px: 0 }), '')}
${P.label(540, 200, 'নিউইয়র্কে', { fill: '#1565c0', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'ছোট্ট একটা ঘরে থাকতেন, কম খেতেন, আর দিনরাত গল্প লিখতেন।',
  svg: svg(``, `${room}${desk}${typewriter(380, 1070, 1)}${at(760, 1460, .85, fan('think', { mouth: 'hmm', brows: 'think', px: -6 }), '')}
${P.label(540, 160, 'দিনরাত লেখা', { fill: '#5d4037', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'গল্প পাঠাতেন নামকরা এক পত্রিকায়। কিন্তু প্রতিবার ফেরত আসত একই উত্তর: না।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#eceff1"/>${floor('#90a4ae')}${at(300, 1460, .85, ed('point', { mouth: 'frown', brows: 'angry', px: 6 }), '')}${letter(560, 800, -8, .3)}${at(820, 1460, .85, fan('stand', { mouth: 'frown', brows: 'up', px: -6 }), '')}
${P.label(540, 200, 'আবারও না', { fill: '#c62828', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'একবার, দুবার নয়। পুরো ছত্রিশ বার সেই পত্রিকা তাঁর গল্প ফিরিয়ে দিল।',
  svg: svg(``, `${room}${pile(36)}${at(540, 1300, .8, fan('think', { mouth: 'frown', brows: 'think', px: 0 }), '')}
${P.label(540, 160, '৩৬ বার প্রত্যাখ্যান', { fill: '#c62828', rot: -2, delay: .2, fs: 70 })}`) });
scenes.push({ narration: 'অন্য কেউ হলে হয়তো হাল ছেড়ে দিত। কিন্তু ফ্যানি থামলেন না। আবার লিখলেন, আবার পাঠালেন।',
  svg: svg(``, `${room}${desk}${typewriter(380, 1070, 1)}${at(760, 1460, .85, fan('hips', { mouth: 'grin', brows: 'angry', px: -6 }), '')}
${P.label(540, 160, 'হাল ছাড়েননি', { fill: '#2e7d32', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'তারপর একদিন এল সেই চিঠি। এবার উত্তর: হ্যাঁ! তাঁর গল্প ছাপা হবে।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#e8f5e9"/>${P.rays(540, 760, '#a5d6a7', .35)}${floor('#a1887f')}
<g transform="translate(540,560)"><g class="pop"><rect x="-220" y="-140" width="440" height="280" fill="#fff" stroke="${O}" stroke-width="7"/>${T(0, 50, 'হ্যাঁ!', 120, '#2e7d32')}</g></g>
${at(540, 1460, .85, fan('point', { mouth: 'grin', brows: 'up', px: 0 }), '')}
${P.label(540, 200, 'অবশেষে হ্যাঁ', { fill: '#2e7d32', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'এরপর আর পেছনে তাকাতে হয়নি। একের পর এক বই, তাঁর গল্প থেকে সিনেমা, এল খ্যাতি আর অনেক টাকা।',
  svg: svg(``, `<defs>${P.grad('f8', '#fff3e0', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#f8)"/>${P.rays(540, 700, '#ffcc80', .32)}${floor('#bcaaa4')}
${book(180, 760, '#e53935', 1)}${book(360, 700, '#1e88e5', 1)}${film(800, 720, 1.1)}
${at(540, 1460, .9, fan('hips', { mouth: 'grin', brows: 'up', px: 0 }), '')}
${P.label(540, 200, 'খ্যাতি আর সাফল্য', { fill: '#e65100', rot: -2, delay: .2, fs: 70 })}`) });
scenes.push({ narration: 'ছত্রিশ বার না শুনেও যিনি থামেননি, সাফল্য শেষে তাঁরই হয়েছে। ফ্যানির গল্প এখানেই শেষ।', caption: 'ফ্যানির গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('f9', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#f9)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, fan('stand', { mouth: 'smile', brows: 'normal', px: 0 }), '')}
${P.label(540, 200, 'ফ্যানির গল্প শেষ', { fill: '#4e342e', rot: -2, delay: .2, fs: 64 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: '৩৬ বার না', series: 'সাফল্যের গল্প · পর্ব ১০', episode: 10, scientist: 'ফ্যানি হার্স্ট', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'লেখিকা ফ্যানি হার্স্টের গল্প এক পত্রিকা ফিরিয়ে দিয়েছিল ছত্রিশ বার। তবু তিনি থামেননি, আর শেষে পেলেন খ্যাতি আর সাফল্য।' }, scenes);
console.log('ep34:', scenes.length, 'scenes');
