// সাফল্যের গল্প · পর্ব ২৭: ফোর্ড আর মডেল টি, সিদ্ধান্তে অটল. Retold in our own words from well-known facts: cars were a
// rich man's toy; Ford decided to build one that ordinary families could buy, though partners wanted costly cars. The
// Model T came out in 1908; the moving assembly line (1913) cut build time from about 12 hours to about 1.5 hours, prices
// kept falling and some 15 million were sold.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const ford = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#8d6e63', outfit: 'coat', cloth: '#37474f', legsColor: '#263238' });
const rich = person({ skin: '#f6d2b0', hair: 'bald', hairColor: '#9e9e9e', outfit: 'coat', cloth: '#4a148c', legsColor: '#212121' });
const pt = i => person({ skin: ['#e8b98e', '#c68642'][i % 2], hair: ['short', 'bald'][i % 2], hairColor: ['#212121', '#9e9e9e'][i % 2], outfit: 'coat', cloth: ['#1565c0', '#6d4c41'][i % 2], legsColor: '#212121' });
const folk = i => person({ skin: ['#c68642', '#e8b98e', '#f6d2b0'][i % 3], hair: ['short', 'long', 'short'][i % 3], hairColor: ['#3e2723', '#212121', '#5d4037'][i % 3], outfit: ['tunic', 'robe', 'tunic'][i % 3], cloth: ['#2e7d32', '#ad1457', '#ef6c00'][i % 3], legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const wheel = x => `<g transform="translate(${x},40)"><circle r="62" fill="#fafafa" stroke="${O}" stroke-width="8"/><circle r="12" fill="${O}"/>${[0, 45, 90, 135].map(a => `<line x1="0" y1="-55" x2="0" y2="55" transform="rotate(${a})" stroke="${O}" stroke-width="4"/>`).join('')}</g>`;
// fancy car (gold) and Model T (black, with roof)
const fancy = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-190 10 L-190 -50 L-80 -60 L-40 -120 L90 -120 L130 -60 L190 -50 L190 10Z" fill="#ffb300" stroke="${O}" stroke-width="7" stroke-linejoin="round"/>${wheel(-120)}${wheel(120)}</g>`;
const modelT = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-200" width="200" height="16" fill="#212121" stroke="${O}" stroke-width="5"/><rect x="-115" y="-190" width="10" height="130" fill="#212121"/><rect x="65" y="-190" width="10" height="130" fill="#212121"/><rect x="-190" y="-70" width="380" height="80" rx="10" fill="#263238" stroke="${O}" stroke-width="7"/><rect x="110" y="-110" width="80" height="45" fill="#263238" stroke="${O}" stroke-width="6"/>${wheel(-120)}${wheel(120)}</g>`;
const coin = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="60" fill="#ffd54f" stroke="${O}" stroke-width="7"/>${T(0, 26, '$', 70, '#6d4c41')}</g>`;

const scenes = [];
scenes.push({ narration: 'একসময় গাড়ি ছিল শুধু ধনীদের শখের জিনিস। সাধারণ মানুষ দূর থেকে তাকিয়ে দেখত।',
  svg: svg(``, `${bg('#f3e5f5', '#ce93d8')}<g class="pop">${fancy(330, 1260, 1.1)}</g>${at(680, 1460, .7, rich('hips', { mouth: 'smile', brows: 'normal', px: 0 }))}${at(960, 1460, .6, folk(1)('think', { mouth: 'o', brows: 'up', px: -6 }))}
${P.label(540, 200, 'গাড়ি শুধু ধনীদের', { fill: '#6a1b9a', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'হেনরি ফোর্ড ঠিক করলেন, তিনি এমন গাড়ি বানাবেন যা কিনতে পারবে সাধারণ পরিবারও।',
  svg: svg(``, `${bg('#e3f2fd', '#a5d6a7')}<g transform="translate(540,560)"><g class="pop"><ellipse rx="320" ry="190" fill="#fff" stroke="${O}" stroke-width="8"/>${modelT(0, 60, .8)}</g></g>${at(540, 1460, .9, ford('think', { mouth: 'smile', brows: 'think', px: 0 }))}
${P.label(540, 200, 'সবার জন্য গাড়ি', { fill: '#1565c0', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'কিন্তু অংশীদাররা রাজি নন। তাঁরা বললেন, দামি গাড়িতেই লাভ বেশি। সস্তা গাড়ি মানেই বড় ঝুঁকি।',
  svg: svg(``, `${bg('#ffebee', '#ef9a9a')}${[190, 890].map((x, i) => at(x, 1460, .72, pt(i)('point', { mouth: 'shout', brows: 'angry', px: 0 }))).join('')}<g transform="translate(540,540)"><g class="pop"><rect x="-280" y="-90" width="560" height="180" rx="45" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 26, 'ঝুঁকি!', 84, '#c62828')}</g></g>${at(540, 1460, .85, ford('stand', { mouth: 'hmm', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'সবাই বাধা দিল', { fill: '#c62828', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'ফোর্ড নিজের সিদ্ধান্ত থেকে এক চুলও সরলেন না।',
  svg: svg(``, `<defs>${P.grad('q4', '#fff3e0', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q4)"/>${P.rays(540, 600, '#ffcc80', .3)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffcc80" stroke="${O}" stroke-width="6"/><g transform="translate(540,560)"><g class="pop">${P.burst(0, 0, 150, '#ffca28')}${T(0, 30, 'না!', 90, '#4e342e')}</g></g>${at(540, 1460, .95, ford('hips', { mouth: 'smile', brows: 'angry', px: 0 }))}
${P.label(540, 200, 'সিদ্ধান্তে অটল', { fill: '#e65100', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: '১৯০৮ সালে বাজারে এল মডেল টি। মজবুত, সহজে চালানো যায়, আর দামেও কম।',
  svg: svg(``, `<defs>${P.grad('q5', '#fffde7', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q5)"/>${P.rays(540, 700, '#ffe082', .3)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffe082" stroke="${O}" stroke-width="6"/>${T(540, 400, '১৯০৮', 100, '#e65100')}<g class="pop">${modelT(540, 820, 1.4)}</g>${at(820, 1460, .7, ford('hips', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'মডেল টি', { fill: '#263238', rot: -2, delay: .2, fs: 90 })}`) });
scenes.push({ narration: 'এরপর তিনি চালু করলেন চলন্ত কারখানা। যে গাড়ি বানাতে লাগত প্রায় বারো ঘণ্টা, এখন লাগল দেড় ঘণ্টার মতো।',
  svg: svg(``, `${bg('#eceff1', '#b0bec5')}<rect x="-800" y="940" width="2680" height="40" fill="#616161" stroke="${O}" stroke-width="6"/>${[-80, 330, 740, 1150].map(x => `<circle cx="${x}" cy="960" r="16" fill="#9e9e9e" stroke="${O}" stroke-width="4"/>`).join('')}<g class="pop">${[150, 560, 970].map(x => modelT(x, 840, .6)).join('')}</g>${[350, 760].map((x, i) => at(x, 1460, .5, pt(i)('point', { mouth: 'smile', brows: 'normal', px: 0 }))).join('')}<g transform="translate(540,450)"><rect x="-380" y="-80" width="760" height="160" rx="40" fill="#fff" stroke="${O}" stroke-width="7"/>${T(0, 25, '১২ ঘণ্টা থেকে দেড় ঘণ্টা', 62, '#2e7d32')}</g>
${P.label(540, 200, 'চলন্ত কারখানা', { fill: '#37474f', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'দাম কমতে কমতে গাড়ি পৌঁছে গেল সাধারণ মানুষের ঘরে। বিক্রি হলো প্রায় দেড় কোটি মডেল টি।',
  svg: svg(``, `${bg('#e8f5e9', '#a5d6a7')}<g class="pop">${modelT(540, 1240, 1.2)}</g>${[110, 970].map((x, i) => at(x, 1460, .6, folk(i + 1)('hips', { mouth: 'grin', brows: 'up', px: 0 }))).join('')}${coin(260, 560, 1)}${coin(820, 560, 1)}${T(540, 590, 'দেড় কোটি', 96, '#2e7d32')}
${P.label(540, 200, 'সবার ঘরে গাড়ি', { fill: '#2e7d32', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'সবাই না বললেও, যিনি নিজের সিদ্ধান্তে অটল থাকেন, জয় শেষে তাঁরই হয়। গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, ford('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'সিদ্ধান্তে অটল থাকুন', { fill: '#4e342e', rot: -2, delay: .2, fs: 68 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'ফোর্ড আর মডেল টি', series: 'সাফল্যের গল্প · পর্ব ২৭', episode: 27, scientist: 'হেনরি ফোর্ড', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'অংশীদাররা বলেছিলেন দামি গাড়িতেই লাভ। তবু হেনরি ফোর্ড সিদ্ধান্তে অটল থেকে বানালেন সবার জন্য সস্তা মডেল টি, আর চলন্ত কারখানায় সেটা পৌঁছে দিলেন দেড় কোটি মানুষের ঘরে।' }, scenes);
console.log('ep51:', scenes.length, 'scenes');
