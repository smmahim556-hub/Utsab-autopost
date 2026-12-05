// সাফল্যের গল্প · পর্ব ১৫: মনের ভেতরের ভয়, নেপোলিয়ন হিল. From the owner's book list (Think and Grow Rich), retold in our own words.
// After accepting Carnegie's challenge, young Hill was hit by self-doubt: no money, little education, no connections; an inner
// voice asked who he was to take on such a big dream. He answered it by deciding firmly to go on, and the doubt lost its hold.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const hill = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#4e342e', outfit: 'coat', cloth: '#455a64', legsColor: '#263238' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const floor = (c = '#8d6e63') => `<rect x="-800" y="1330" width="2680" height="590" fill="${c}" stroke="${O}" stroke-width="6"/>`;
const room = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/>${floor(f)}`;
const bubble = (x, y, t, c = '#fff', tc = '#37474f', w = 300) => `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="-70" width="${w}" height="140" rx="40" fill="${c}" stroke="${O}" stroke-width="6"/>${T(0, 22, t, 58, tc)}</g>`;
const shadow = `<g transform="translate(540,470)" opacity=".85"><path d="M-160 220 Q-200 -60 0 -200 Q200 -60 160 220 Q80 180 0 220 Q-80 180 -160 220Z" fill="#37474f" stroke="${O}" stroke-width="7"/><circle cx="-55" cy="-40" r="22" fill="#ef5350"/><circle cx="55" cy="-40" r="22" fill="#ef5350"/></g>`;
const road = `<path d="M240 1920 L470 1330 L610 1330 L840 1920Z" fill="#9e9e9e" stroke="${O}" stroke-width="6"/><path d="M540 1360 L540 1900" stroke="#fff" stroke-width="12" stroke-dasharray="50 40"/>`;

const scenes = [];
scenes.push({ narration: 'কার্নেগির চ্যালেঞ্জে রাজি হয়ে ঘরে ফিরলেন তরুণ নেপোলিয়ন হিল। মনে তখন অনেক আনন্দ।',
  svg: svg(``, `${room('#fff8e1', '#a1887f')}${P.rays(540, 600, '#ffe082', .3)}${at(540, 1460, .9, hill('hips', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'বড় স্বপ্নের শুরু', { fill: '#e65100', rot: -2, delay: .2, fs: 72 })}`) });
scenes.push({ narration: 'কিন্তু রাত নামতেই মনের ভেতর থেকে একটা কণ্ঠ বলে উঠল, তুমি কে এত বড় স্বপ্ন দেখার?',
  svg: svg(``, `${room('#263238', '#37474f')}<g class="pop">${shadow}</g>${at(540, 1460, .85, hill('stand', { mouth: 'o', brows: 'up', px: 0 }))}
${P.label(540, 200, 'ভেতরের কণ্ঠ', { fill: '#455a64', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'কণ্ঠটা মনে করিয়ে দিল: তোমার টাকা নেই, বড় ডিগ্রি নেই, চেনাজানা বড় মানুষও নেই।',
  svg: svg(``, `${room('#263238', '#37474f')}<g class="pop">${bubble(250, 420, 'টাকা নেই', '#ef5350', '#fff')}</g><g class="pop" style="animation-delay:.3s">${bubble(830, 560, 'ডিগ্রি নেই', '#ef5350', '#fff')}</g><g class="pop" style="animation-delay:.6s">${bubble(300, 720, 'চেনাজানা নেই', '#ef5350', '#fff', 380)}</g>${at(600, 1460, .85, hill('think', { mouth: 'frown', brows: 'think', px: 0 }))}
${P.label(540, 200, 'সন্দেহের তালিকা', { fill: '#c62828', rot: -2, delay: .2, fs: 70 })}`) });
scenes.push({ narration: 'এক মুহূর্তের জন্য হিলেরও মনে হলো, হয়তো কাজটা তাঁর দ্বারা হবে না।',
  svg: svg(``, `${room('#37474f', '#455a64')}<g transform="translate(540,560)"><g class="pop">${P.burst(0, 0, 150, '#90a4ae')}${T(0, 30, '?', 120, '#263238')}</g></g>${at(540, 1460, .85, hill('think', { mouth: 'frown', brows: 'think', px: 0 }))}
${P.label(540, 200, 'হার মানব?', { fill: '#455a64', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'তারপর তিনি বুঝলেন, এই ভয় বাইরের কেউ নয়। এটা তাঁর নিজের মনের তৈরি।',
  svg: svg(``, `${room('#cfd8dc', '#90a4ae')}<g opacity=".45">${shadow}</g>${at(540, 1460, .85, hill('point', { mouth: 'hmm', brows: 'up', px: 0 }))}
${P.label(540, 200, 'ভয়টা মনের তৈরি', { fill: '#1565c0', rot: -2, delay: .2, fs: 70 })}`) });
scenes.push({ narration: 'হিল দৃঢ় গলায় নিজেকে বললেন, আমি পারব, আর আমি করবই।',
  svg: svg(``, `<defs>${P.grad('h6', '#e8f5e9', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#h6)"/>${floor('#a5d6a7')}<g class="pop">${bubble(540, 560, 'আমি পারব!', '#2e7d32', '#fff', 420)}</g>${at(540, 1460, .9, hill('point', { mouth: 'shout', brows: 'angry', px: 0 }))}
${P.label(540, 200, 'দৃঢ় সিদ্ধান্ত', { fill: '#2e7d32', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'সিদ্ধান্ত নিতেই ভয়টা দুর্বল হয়ে গেল। সামনে পড়ে রইল লম্বা, কিন্তু পরিষ্কার পথ।',
  svg: svg(``, `<defs>${P.grad('h7', '#e3f2fd', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#h7)"/>${P.rays(540, 500, '#fff59d', .35)}${floor('#a5d6a7')}${road}${at(540, 1300, .7, hill('hips', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'পথ পরিষ্কার', { fill: '#1565c0', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'বড় স্বপ্নের পথে সবচেয়ে বড় বাধা প্রায়ই নিজের মনের ভয়। হিলের এই গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('h8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#h8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, hill('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'হিলের গল্প শেষ', { fill: '#4e342e', rot: -2, delay: .2, fs: 68 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'মনের ভেতরের ভয়', series: 'সাফল্যের গল্প · পর্ব ১৫', episode: 15, scientist: 'নেপোলিয়ন হিল', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'কার্নেগির চ্যালেঞ্জ নেওয়ার পর নেপোলিয়ন হিলের মনে প্রশ্ন জাগল, তুমি কে এত বড় স্বপ্ন দেখার? দৃঢ় সিদ্ধান্ত নিয়েই সেই ভয় জয় করলেন তিনি।' }, scenes);
console.log('ep39:', scenes.length, 'scenes');
