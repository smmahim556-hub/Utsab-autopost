// সাফল্যের গল্প · পর্ব ১৭: কার্নেগির ৫০ জনের দল. From the owner's book list (Think and Grow Rich), retold in our own words.
// Hill reports that Andrew Carnegie credited his fortune to a master-mind group of about fifty men he gathered to make and
// sell steel; Carnegie did not know every technical detail himself, but he knew how to pick people who did and to have
// them work together toward one aim. Hill's point: an organised group of minds multiplies what one person can do.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const carn = person({ skin: '#f6d2b0', hair: 'bald', hairColor: '#eeeeee', beard: 'short', beardColor: '#eeeeee', outfit: 'coat', cloth: '#212121', legsColor: '#212121' });
const crowdP = i => person({ skin: ['#f3c9a0', '#e0ac69', '#f6d2b0', '#c68642'][i % 4], hair: i % 3 ? 'short' : 'bald', hairColor: ['#3e2723', '#5d4037', '#9e9e9e'][i % 3], outfit: 'coat', cloth: ['#37474f', '#5d4037', '#1b5e20', '#4a148c', '#0d47a1'][i % 5], legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const floor = (c = '#8d6e63') => `<rect x="-800" y="1330" width="2680" height="590" fill="${c}" stroke="${O}" stroke-width="6"/>`;
const room = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/>${floor(f)}`;
const factory = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-260 160 L-260 -20 L-150 -90 L-150 -20 L-40 -90 L-40 -20 L70 -90 L70 -20 L260 -20 L260 160Z" fill="#8d6e63" stroke="${O}" stroke-width="7"/><rect x="150" y="-220" width="60" height="200" fill="#6d4c41" stroke="${O}" stroke-width="7"/><circle cx="200" cy="-270" r="40" fill="#cfd8dc" stroke="${O}" stroke-width="5"/><circle cx="250" cy="-320" r="30" fill="#cfd8dc" stroke="${O}" stroke-width="5"/>${[-190, -80, 30, 140].map(x => `<rect x="${x}" y="40" width="60" height="60" fill="#ffd54f" stroke="${O}" stroke-width="5"/>`).join('')}</g>`;
const beam = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-220 -60 L220 -60 L220 -30 L30 -30 L30 30 L220 30 L220 60 L-220 60 L-220 30 L-30 30 L-30 -30 L-220 -30Z" fill="#90a4ae" stroke="${O}" stroke-width="7"/></g>`;
const row = (y, n, s, x0, dx, delay = 0) => Array.from({ length: n }, (_, i) => `<g class="pop" style="animation-delay:${delay + i * .06}s">${at(x0 + i * dx, y, s, crowdP(i)('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}</g>`).join('');

const scenes = [];
scenes.push({ narration: 'অ্যান্ড্রু কার্নেগি গড়ে তুলেছিলেন বিশাল ইস্পাতের ব্যবসা, হয়েছিলেন বিশ্বের অন্যতম ধনী মানুষ।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#ffe0b2"/>${floor('#8d6e63')}${factory(540, 640, .95)}${at(540, 1460, .9, carn('hips', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'ইস্পাতের রাজা', { fill: '#4e342e', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'অবাক করা কথা হলো, ইস্পাত তৈরির সব খুঁটিনাটি তিনি নিজে জানতেন না।',
  svg: svg(``, `${room('#eceff1', '#90a4ae')}<g class="pop">${beam(540, 560, 1.2)}</g><g transform="translate(820,420)"><g class="pop" style="animation-delay:.3s">${P.burst(0, 0, 90, '#ffca28')}${T(0, 30, '?', 90, '#4e342e')}</g></g>${at(540, 1460, .9, carn('think', { mouth: 'hmm', brows: 'think', px: 0 }))}
${P.label(540, 200, 'সব জানতেন না', { fill: '#455a64', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'তাহলে রহস্য কী? তিনি নিজেই বলেছিলেন, তাঁর সাফল্যের পেছনে ছিল প্রায় পঞ্চাশ জনের একটা দল।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#e3f2fd"/>${floor('#90a4ae')}<g transform="translate(540,560)"><circle r="180" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 30, '৫০', 150, '#1565c0')}${T(0, 110, 'জন', 56, '#37474f')}</g>${at(540, 1460, .9, carn('point', { mouth: 'smile', brows: 'up', px: 0 }))}
${P.label(540, 200, 'রহস্যটা কী?', { fill: '#1565c0', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'দলে ছিলেন প্রকৌশলী, রসায়নবিদ, হিসাবরক্ষক, বিক্রেতা। প্রত্যেকে নিজের কাজে সেরা।',
  svg: svg(``, `${room('#fff8e1', '#a1887f')}${row(900, 5, .45, 140, 200)}${row(1460, 4, .55, 240, 200, .3)}
${P.label(540, 200, 'যার যার কাজে সেরা', { fill: '#e65100', rot: -2, delay: .2, fs: 68 })}`) });
scenes.push({ narration: 'কার্নেগির কাজ ছিল ঠিক মানুষটাকে বেছে নেওয়া, আর সবাইকে এক লক্ষ্যে এক সঙ্গে চালানো।',
  svg: svg(``, `<defs>${P.grad('m5', '#ede7f6', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m5)"/>${floor('#b39ddb')}<g transform="translate(540,560)"><g class="pop">${P.burst(0, 0, 170, '#7e57c2')}${T(0, 24, 'এক লক্ষ্য', 58, '#fff')}</g></g>${at(160, 1460, .6, crowdP(0)('stand', { mouth: 'smile', brows: 'up', px: 6 }))}${at(920, 1460, .6, crowdP(1)('stand', { mouth: 'smile', brows: 'up', px: -6 }))}${at(540, 1460, .9, carn('point', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'ঠিক মানুষ, এক দল', { fill: '#5e35b1', rot: -2, delay: .2, fs: 68 })}`) });
scenes.push({ narration: 'এক জনের মাথায় যত বুদ্ধি, পঞ্চাশ জনের মিলিত মাথায় তার চেয়ে অনেক বেশি।',
  svg: svg(``, `${room('#e8f5e9', '#a5d6a7')}<g transform="translate(270,600)"><circle r="120" fill="#fff" stroke="${O}" stroke-width="7"/>${T(0, 40, '১', 120, '#455a64')}</g>${T(540, 640, '<', 140, '#2e7d32')}<g transform="translate(810,600)"><g class="pop"><circle r="160" fill="#66bb6a" stroke="${O}" stroke-width="7"/>${T(0, 50, '৫০', 130, '#fff')}</g></g>${at(540, 1460, .9, carn('offer', { mouth: 'smile', brows: 'up', px: 0 }))}
${P.label(540, 200, 'মিলিত বুদ্ধি', { fill: '#2e7d32', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'সেই দলের জোরেই কার্নেগির কারখানা ছড়িয়ে পড়ল, আর গড়ে উঠল বিপুল সম্পদ।',
  svg: svg(``, `<defs>${P.grad('m7', '#fff3e0', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m7)"/>${P.rays(540, 600, '#ffcc80', .32)}${floor('#bcaaa4')}${[160, 540, 920].map((x, i) => `<g class="pop" style="animation-delay:${i * .2}s">${factory(x, 640, .6)}</g>`).join('')}${at(540, 1460, .9, carn('point', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'বিপুল সম্পদ', { fill: '#e65100', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'একা সব জানার দরকার নেই। দরকার সঠিক মানুষদের নিয়ে একটা দল। কার্নেগির গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, carn('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'কার্নেগির গল্প শেষ', { fill: '#4e342e', rot: -2, delay: .2, fs: 64 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'কার্নেগির ৫০ জনের দল', series: 'সাফল্যের গল্প · পর্ব ১৭', episode: 17, scientist: 'অ্যান্ড্রু কার্নেগি', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'ইস্পাতের সব খুঁটিনাটি নিজে না জেনেও বিশ্বের অন্যতম ধনী হয়েছিলেন অ্যান্ড্রু কার্নেগি। রহস্য ছিল নিজের কাজে সেরা প্রায় পঞ্চাশ জনের একটি দল।' }, scenes);
console.log('ep41:', scenes.length, 'scenes');
