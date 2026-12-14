// সাফল্যের গল্প · পর্ব ৩২: ব্যর্থতার পর ব্যর্থতা, তারপর লিংকন. Retold in our own words from well-known facts: Abraham
// Lincoln grew up poor with about a year of schooling; lost his first election (1832); a store he co-owned failed and left
// debts he spent years repaying; he lost Senate races (1855, 1858, the second after the famous debates with Douglas); yet
// in 1860 he was elected President of the United States.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const boy = person({ skin: '#e8b98e', hair: 'short', hairColor: '#212121', outfit: 'tunic', cloth: '#8d6e63', legsColor: '#5d4037' });
const lin = person({ skin: '#e8b98e', hair: 'short', hairColor: '#212121', beard: 'short', beardColor: '#212121', outfit: 'coat', cloth: '#212121', legsColor: '#212121' });
const young = person({ skin: '#e8b98e', hair: 'short', hairColor: '#212121', outfit: 'coat', cloth: '#4e342e', legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const HAT = `<g transform="translate(0,-735)"><rect x="-60" y="-150" width="120" height="150" fill="#212121" stroke="${O}" stroke-width="6"/><rect x="-95" y="-10" width="190" height="22" rx="8" fill="#212121" stroke="${O}" stroke-width="6"/></g>`;
const cabin = (x, y) => `<g transform="translate(${x},${y})"><rect x="-260" y="-260" width="520" height="300" fill="#8d6e63" stroke="${O}" stroke-width="8"/>${[-200, -140, -80, -20].map(yy => `<line x1="-260" y1="${yy}" x2="260" y2="${yy}" stroke="${O}" stroke-width="4"/>`).join('')}<path d="M-300 -260 L0 -420 L300 -260Z" fill="#5d4037" stroke="${O}" stroke-width="8" stroke-linejoin="round"/><rect x="60" y="-140" width="110" height="180" fill="#4e342e" stroke="${O}" stroke-width="6"/></g>`;
const fire = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -150 Q60 -80 40 -20 Q80 -60 70 -110 Q120 -20 60 30 L-60 30 Q-120 -20 -70 -110 Q-80 -60 -40 -20 Q-60 -80 0 -150Z" fill="#ff7043" stroke="${O}" stroke-width="6"/><rect x="-90" y="25" width="180" height="26" rx="10" fill="#6d4c41" stroke="${O}" stroke-width="5"/></g>`;
const book = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-110" y="-75" width="220" height="150" rx="10" fill="${c}" stroke="${O}" stroke-width="7"/><line x1="0" y1="-75" x2="0" y2="75" stroke="${O}" stroke-width="6"/></g>`;
const ballot = (x, y, s, mark) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-160" y="-60" width="320" height="220" fill="#90a4ae" stroke="${O}" stroke-width="7"/><rect x="-60" y="-70" width="120" height="20" fill="${O}"/><rect x="-90" y="-230" width="180" height="200" fill="#fff" stroke="${O}" stroke-width="6"/>${T(0, -100, mark, 110, mark === '✓' ? '#2e7d32' : '#c62828')}</g>`;
const shop = (x, y) => `<g transform="translate(${x},${y})"><rect x="-280" y="-300" width="560" height="340" fill="#d7ccc8" stroke="${O}" stroke-width="8"/><rect x="-300" y="-380" width="600" height="90" fill="#8d6e63" stroke="${O}" stroke-width="7"/>${T(0, -315, 'দোকান', 60, '#fff')}<rect x="-220" y="-220" width="180" height="150" fill="#b0bec5" stroke="${O}" stroke-width="6"/><rect x="60" y="-220" width="140" height="260" fill="#6d4c41" stroke="${O}" stroke-width="6"/><rect x="-250" y="-160" width="500" height="70" fill="#fff" stroke="${O}" stroke-width="6" transform="rotate(-12)"/>${`<text x="0" y="-100" transform="rotate(-12)" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="56" fill="#c62828">বন্ধ</text>`}</g>`;
const house = (x, y) => `<g transform="translate(${x},${y})"><rect x="-340" y="-260" width="680" height="300" fill="#fafafa" stroke="${O}" stroke-width="8"/><path d="M-200 -260 L0 -380 L200 -260Z" fill="#eceff1" stroke="${O}" stroke-width="7"/>${[-280, -180, -80, 20, 120, 220, 320].map(xx => `<rect x="${xx - 18}" y="-250" width="36" height="290" fill="#fff" stroke="${O}" stroke-width="5"/>`).join('')}<rect x="-660" y="-40" width="1320" height="80" fill="none"/></g>`;

const scenes = [];
scenes.push({ narration: 'আমেরিকার এক কাঠের কুঁড়েঘরে বড় হয়েছিলেন আব্রাহাম লিংকন। স্কুলে গিয়েছিলেন সব মিলিয়ে বছরখানেক, বাকিটা শিখেছেন আগুনের আলোয় বই পড়ে।',
  svg: svg(``, `${bg('#fff3e0', '#a5d6a7')}${cabin(760, 1100)}${fire(250, 1300, .9)}${at(450, 1460, .75, boy('hold', { mouth: 'smile', brows: 'normal', px: -4 }, `<g transform="translate(0,-400) scale(.55)">${book(0, 0, 1, '#1565c0')}</g>`))}
${P.label(540, 200, 'গরিব ঘরের ছেলে', { fill: '#6d4c41', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'বড় হয়ে প্রথমবার নির্বাচনে দাঁড়ালেন। হেরে গেলেন।',
  svg: svg(``, `${bg('#ffebee', '#ef9a9a')}<g class="pop">${ballot(780, 1100, 1, '✗')}</g>${T(780, 600, '১৮৩২', 90, '#c62828')}${at(330, 1460, .85, young('stand', { mouth: 'frown', brows: 'up', px: 6 }))}
${P.label(540, 200, 'প্রথম হার', { fill: '#c62828', rot: -2, delay: .2, fs: 88 })}`) });
scenes.push({ narration: 'তারপর এক বন্ধুর সঙ্গে দোকান খুললেন। সেই দোকানও ডুবে গেল, ঘাড়ে চাপল বড় ঋণ।',
  svg: svg(``, `${bg('#efebe9', '#bcaaa4')}${shop(600, 1250)}${at(200, 1460, .75, young('think', { mouth: 'frown', brows: 'up', px: 6 }))}
${P.label(540, 200, 'দোকান ডুবল', { fill: '#5d4037', rot: -2, delay: .2, fs: 88 })}`) });
scenes.push({ narration: 'পালিয়ে যাননি। বছরের পর বছর খেটে সেই ঋণের প্রতিটি টাকা শোধ করলেন। লোকে তাঁকে ডাকত সৎ এইব।',
  svg: svg(``, `<defs>${P.grad('q4', '#fffde7', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q4)"/>${P.rays(540, 600, '#ffe082', .28)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffe082" stroke="${O}" stroke-width="6"/><g transform="translate(540,560)"><g class="pop"><rect x="-300" y="-90" width="600" height="180" rx="45" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 24, 'সৎ এইব', 84, '#2e7d32')}</g></g>${at(540, 1460, .85, young('hips', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'ঋণ শোধ', { fill: '#2e7d32', rot: -2, delay: .2, fs: 88 })}`) });
scenes.push({ narration: 'পরে দুবার সিনেটর হওয়ার লড়াইয়ে নামলেন। দুবারই হারলেন। অনেকে বলল, এবার থামো।',
  svg: svg(``, `${bg('#eceff1', '#b0bec5')}<g class="pop">${ballot(300, 1100, .8, '✗')}${ballot(780, 1100, .8, '✗')}</g>${T(300, 640, '১৮৫৫', 80, '#c62828')}${T(780, 640, '১৮৫৮', 80, '#c62828')}${at(540, 1500, .65, lin('stand', { mouth: 'hmm', brows: 'normal', px: 0 }, HAT))}
${P.label(540, 200, 'আবার হার', { fill: '#455a64', rot: -2, delay: .2, fs: 88 })}`) });
scenes.push({ narration: 'কিন্তু প্রতিটি হার থেকে তিনি শিখলেন। তাঁর বক্তৃতা শুনতে দূর দূর থেকে মানুষ আসতে লাগল।',
  svg: svg(``, `${bg('#e3f2fd', '#a5d6a7')}<rect x="340" y="1150" width="400" height="190" fill="#8d6e63" stroke="${O}" stroke-width="7"/>${at(540, 1160, .7, lin('point', { mouth: 'shout', brows: 'normal', px: 0 }, HAT))}${[60, 230, 850, 1020].map((x, i) => at(x, 1560, .45, young('cheer', { mouth: 'grin', brows: 'up', px: 0 }))).join('')}
${P.label(540, 200, 'হার থেকে শেখা', { fill: '#1565c0', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'আর ১৮৬০ সালে সেই মানুষটিই হলেন আমেরিকার প্রেসিডেন্ট।',
  svg: svg(``, `<defs>${P.grad('q7', '#fffde7', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q7)"/>${P.rays(540, 640, '#ffe082', .3)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffe082" stroke="${O}" stroke-width="6"/>${T(540, 380, '১৮৬০', 100, '#e65100')}<g class="pop">${house(620, 1290)}</g>${at(150, 1480, .7, lin('hips', { mouth: 'grin', brows: 'up', px: 0 }, HAT))}
${P.label(540, 200, 'প্রেসিডেন্ট লিংকন', { fill: '#e65100', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'হার মানেই শেষ নয়। লিংকন দেখিয়ে দিলেন, যে থামে না, জয় তারই। গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, .95, lin('stand', { mouth: 'smile', brows: 'normal', px: 0 }, HAT))}
${P.label(540, 200, 'হার মানেই শেষ নয়', { fill: '#4e342e', rot: -2, delay: .2, fs: 70 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'ব্যর্থতার পর লিংকন', series: 'সাফল্যের গল্প · পর্ব ৩২', episode: 32, scientist: 'আব্রাহাম লিংকন', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'নির্বাচনে হার, দোকান ডুবে ঋণ, সিনেটে দুবার হার। তবু থামেননি আব্রাহাম লিংকন। ১৮৬০ সালে তিনিই হলেন আমেরিকার প্রেসিডেন্ট।' }, scenes);
console.log('ep56:', scenes.length, 'scenes');
