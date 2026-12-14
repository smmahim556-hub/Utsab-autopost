// সাফল্যের গল্প · পর্ব ৩৩: দাসমুক্তির ঘোষণা, লিংকনের সবচেয়ে কঠিন সিদ্ধান্ত. Retold in our own words from well-known facts:
// the American Civil War split the country in 1861; many advisers warned Lincoln against acting on slavery; after long thought
// he signed the Emancipation Proclamation on 1 January 1863. His hand was tired from hours of handshakes, and he steadied it so
// no one would think he had hesitated ("if my name ever goes into history it will be for this act"). In 1865 the 13th
// Amendment ended slavery across the country.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const lin = person({ skin: '#e8b98e', hair: 'short', hairColor: '#212121', beard: 'short', beardColor: '#212121', outfit: 'coat', cloth: '#212121', legsColor: '#212121' });
const adv = i => person({ skin: ['#f6d2b0', '#f3c9a0'][i % 2], hair: ['bald', 'short'][i % 2], hairColor: ['#9e9e9e', '#5d4037'][i % 2], outfit: 'coat', cloth: ['#37474f', '#4e342e'][i % 2], legsColor: '#212121' });
const folk = i => person({ skin: ['#8d5524', '#c68642', '#6d3b1a', '#a0522d'][i % 4], hair: ['short', 'long', 'short', 'long'][i % 4], hairColor: '#1b1b1b', outfit: ['tunic', 'robe', 'tunic', 'robe'][i % 4], cloth: ['#2e7d32', '#ef6c00', '#1565c0', '#ad1457'][i % 4], legsColor: '#3e2723' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const HAT = `<g transform="translate(0,-735)"><rect x="-60" y="-150" width="120" height="150" fill="#212121" stroke="${O}" stroke-width="6"/><rect x="-95" y="-10" width="190" height="22" rx="8" fill="#212121" stroke="${O}" stroke-width="6"/></g>`;
const link = (x, y, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="50" ry="30" fill="none" stroke="#757575" stroke-width="16" transform="rotate(${r} ${x} ${y})"/>`;
const chain = (x, y, s, broken) => `<g transform="translate(${x},${y}) scale(${s})">${broken ? `${link(-170, 0)}${link(-90, 0, 90)}<g transform="rotate(-25 -60 0)">${link(-20, -10)}</g><g transform="rotate(25 60 0)">${link(30, -10)}</g>${link(100, 0, 90)}${link(180, 0)}` : `${[-180, -90, 0, 90, 180].map((xx, i) => link(xx, 0, i % 2 ? 90 : 0)).join('')}`}</g>`;
const desk = (x, y) => `<g transform="translate(${x},${y})"><rect x="-260" y="-20" width="520" height="40" fill="#795548" stroke="${O}" stroke-width="7"/><rect x="-240" y="20" width="30" height="190" fill="#6d4c41" stroke="${O}" stroke-width="6"/><rect x="210" y="20" width="30" height="190" fill="#6d4c41" stroke="${O}" stroke-width="6"/></g>`;
const doc = (x, y, s, signed) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-200" width="300" height="400" fill="#fffdf5" stroke="${O}" stroke-width="7"/>${[-150, -110, -70, -30, 10, 50].map(yy => `<line x1="-115" y1="${yy}" x2="115" y2="${yy}" stroke="#8d6e63" stroke-width="6"/>`).join('')}${signed ? `<path d="M-90 140 Q-60 100 -30 140 Q0 170 30 120 Q60 100 100 140" fill="none" stroke="#1a237e" stroke-width="8" stroke-linecap="round"/>` : `<line x1="-90" y1="140" x2="100" y2="140" stroke="${O}" stroke-width="4" stroke-dasharray="12 10"/>`}</g>`;
const candle = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-25" y="-120" width="50" height="120" fill="#fff8e1" stroke="${O}" stroke-width="6"/><path d="M0 -190 Q30 -150 0 -125 Q-30 -150 0 -190Z" fill="#ffb300" stroke="${O}" stroke-width="5"/></g>`;

const scenes = [];
scenes.push({ narration: '১৮৬১ সাল। আমেরিকা তখন দুই ভাগ, শুরু হয়েছে ভয়াবহ গৃহযুদ্ধ। দেশের প্রেসিডেন্ট আব্রাহাম লিংকন।',
  svg: svg(``, `${bg('#eceff1', '#b0bec5')}<g class="pop"><path d="M180 420 L900 420 L900 900 L180 900Z" fill="#a5d6a7" stroke="${O}" stroke-width="8"/><path d="M520 400 L560 520 L500 620 L570 720 L510 820 L560 920" fill="none" stroke="#c62828" stroke-width="18" stroke-linejoin="round"/></g>${T(540, 370, '১৮৬১', 90, '#c62828')}${at(540, 1500, .55, lin('stand', { mouth: 'frown', brows: 'up', px: 0 }, HAT))}
${P.label(540, 200, 'দেশ দুই ভাগ', { fill: '#c62828', rot: -2, delay: .2, fs: 86 })}`) });
scenes.push({ narration: 'দেশের লাখ লাখ মানুষ তখনও ছিলেন দাস, শিকলে বাঁধা জীবন। লিংকন জানতেন, এই অন্যায় শেষ করতেই হবে।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#5d4037"/><rect x="-800" y="1330" width="2680" height="590" fill="#4e342e" stroke="${O}" stroke-width="6"/><g class="pop">${chain(540, 640, 1.3, false)}</g>${at(540, 1460, .8, lin('think', { mouth: 'hmm', brows: 'think', px: 0 }, HAT))}
${P.label(540, 200, 'শিকলে বাঁধা জীবন', { fill: '#ffcc80', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'কিন্তু উপদেষ্টারা ভয় দেখালেন। বললেন, এখন এমন সিদ্ধান্ত নিলে যুদ্ধ আরও খারাপ হবে, মানুষ রেগে যাবে।',
  svg: svg(``, `${bg('#ffebee', '#ef9a9a')}${[190, 890].map((x, i) => at(x, 1460, .72, adv(i)('point', { mouth: 'shout', brows: 'angry', px: 0 }))).join('')}<g transform="translate(540,540)"><g class="pop"><rect x="-280" y="-90" width="560" height="180" rx="45" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 26, 'এখন না!', 84, '#c62828')}</g></g>${at(540, 1460, .78, lin('stand', { mouth: 'hmm', brows: 'normal', px: 0 }, HAT))}
${P.label(540, 200, 'সবাই ভয় পেল', { fill: '#c62828', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'লিংকন রাতের পর রাত ভাবলেন। শেষে সিদ্ধান্ত নিলেন, যা ঠিক, সেটাই করবেন।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#1a237e"/>${P.stars(28)}<rect x="-800" y="1330" width="2680" height="590" fill="#283593" stroke="${O}" stroke-width="6"/><circle cx="820" cy="1000" r="220" fill="#ffe082" opacity=".2"/>${candle(820, 1130, 1)}${desk(820, 1150)}${at(400, 1460, .8, lin('think', { mouth: 'hmm', brows: 'think', px: 6 }, HAT))}
${P.label(540, 200, 'রাতের পর রাত', { fill: '#ffca28', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: '১৮৬৩ সালের পয়লা জানুয়ারি। সারাদিন অতিথিদের সঙ্গে হাত মেলাতে মেলাতে তাঁর হাত কাঁপছিল। তিনি একটু থামলেন, যাতে সইটা কাঁপা না দেখায়।',
  svg: svg(``, `${bg('#fff8e1', '#d7ccc8')}${T(540, 400, '১৮৬৩', 100, '#e65100')}${desk(540, 1180)}<g class="pop">${doc(540, 980, .7, false)}</g>${at(200, 1460, .8, lin('offer', { mouth: 'hmm', brows: 'normal', px: 6 }, HAT))}
${P.label(540, 200, 'কাঁপা হাত', { fill: '#6d4c41', rot: -2, delay: .2, fs: 88 })}`) });
scenes.push({ narration: 'তারপর দৃঢ় হাতে সই করলেন দাসমুক্তির ঘোষণায়। বললেন, ইতিহাসে যদি আমার নাম থাকে, তা থাকবে এই কাজের জন্য।',
  svg: svg(``, `<defs>${P.grad('q6', '#fffde7', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q6)"/>${P.rays(540, 640, '#ffe082', .3)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffe082" stroke="${O}" stroke-width="6"/><g class="pop">${doc(540, 640, 1.2, true)}</g>${at(540, 1460, .62, lin('hips', { mouth: 'smile', brows: 'normal', px: 0 }, HAT))}
${P.label(540, 200, 'দাসমুক্তির ঘোষণা', { fill: '#1a237e', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'শিকল ভাঙতে শুরু করল। আর ১৮৬৫ সালে নতুন আইনে পুরো দেশ থেকেই দাসপ্রথা চিরতরে শেষ হলো।',
  svg: svg(``, `<defs>${P.grad('q7', '#e8f5e9', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q7)"/>${P.rays(540, 620, '#c8e6c9', .4)}<rect x="-800" y="1330" width="2680" height="590" fill="#a5d6a7" stroke="${O}" stroke-width="6"/><g class="pop">${chain(540, 560, 1.2, true)}</g>${T(540, 820, '১৮৬৫', 90, '#2e7d32')}${[120, 370, 710, 960].map((x, i) => at(x, 1460, .55, folk(i)('cheer', { mouth: 'grin', brows: 'up', px: 0 }))).join('')}
${P.label(540, 200, 'মুক্তি', { fill: '#2e7d32', rot: -2, delay: .2, fs: 96 })}`) });
scenes.push({ narration: 'কঠিন সময়েই আসল নেতার পরিচয়। যা ঠিক, ভয় পেলেও সেটা করার সাহস রাখুন। গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, .95, lin('stand', { mouth: 'smile', brows: 'normal', px: 0 }, HAT))}
${P.label(540, 200, 'ঠিক কাজের সাহস', { fill: '#4e342e', rot: -2, delay: .2, fs: 72 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'লিংকনের কঠিন সিদ্ধান্ত', series: 'সাফল্যের গল্প · পর্ব ৩৩', episode: 33, scientist: 'আব্রাহাম লিংকন', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'গৃহযুদ্ধের মাঝে সবাই ভয় দেখালেও ১৮৬৩ সালে দাসমুক্তির ঘোষণায় সই করলেন আব্রাহাম লিংকন। কাঁপা হাত থামিয়ে দৃঢ় সইয়ে শুরু হলো লাখো মানুষের মুক্তি।' }, scenes);
console.log('ep57:', scenes.length, 'scenes');
