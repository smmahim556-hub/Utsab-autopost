// সাফল্যের গল্প · পর্ব ১৯: লিংকন এলেন বিছানার পাশে. From the owner's book list (Think and Grow Rich), retold in our own words.
// Hill writes that his imaginary council became so lifelike that he grew uneasy and stopped it for months; then one night
// he woke and seemed to see Lincoln at his bedside, saying the world would soon need his work in hard times ahead and that
// he should get back to it. Hill himself says he does not know whether it was a dream or imagination; it renewed his drive.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const hill = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#4e342e', outfit: 'coat', cloth: '#455a64', legsColor: '#263238' });
const lincoln = person({ skin: '#e8b98e', hair: 'short', hairColor: '#212121', beard: 'short', beardColor: '#212121', outfit: 'coat', cloth: '#212121', legsColor: '#212121' });
const guest = i => person({ skin: ['#f6d2b0', '#f3c9a0', '#e8b98e'][i % 3], hair: ['bald', 'short', 'short'][i % 3], hairColor: ['#eeeeee', '#3e2723', '#9e9e9e'][i % 3], outfit: 'coat', cloth: ['#37474f', '#4e342e', '#1a237e', '#263238', '#4a148c'][i % 5], legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const night = () => `<rect x="-800" width="2680" height="1920" fill="#1f2a6b"/>${P.stars(30)}<rect x="-800" y="1330" width="2680" height="590" fill="#283593" stroke="${O}" stroke-width="6"/>`;
const moon = (x, y) => `<circle cx="${x}" cy="${y}" r="90" fill="#fff59d" stroke="${O}" stroke-width="6"/><circle cx="${x + 40}" cy="${y - 25}" r="80" fill="#1f2a6b"/>`;
const win = (x, y) => `<rect x="${x - 170}" y="${y - 150}" width="340" height="300" fill="#1a237e" stroke="${O}" stroke-width="8"/>${P.stars ? '' : ''}<circle cx="${x + 40}" cy="${y - 40}" r="55" fill="#fff59d"/><circle cx="${x + 65}" cy="${y - 55}" r="48" fill="#1a237e"/><line x1="${x}" y1="${y - 150}" x2="${x}" y2="${y + 150}" stroke="${O}" stroke-width="7"/><line x1="${x - 170}" y1="${y}" x2="${x + 170}" y2="${y}" stroke="${O}" stroke-width="7"/>`;
const bed = x => `<g transform="translate(${x},1330)"><rect x="-230" y="-200" width="40" height="200" fill="#6d4c41" stroke="${O}" stroke-width="6"/><rect x="-200" y="-110" width="420" height="80" rx="16" fill="#90caf9" stroke="${O}" stroke-width="6"/><rect x="-190" y="-140" width="110" height="45" rx="20" fill="#fff" stroke="${O}" stroke-width="5"/><rect x="-200" y="-30" width="420" height="30" fill="#6d4c41" stroke="${O}" stroke-width="6"/></g>`;
const hat = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-60" y="-150" width="120" height="150" fill="#212121" stroke="${O}" stroke-width="6"/><rect x="-95" y="-10" width="190" height="22" rx="8" fill="#212121" stroke="${O}" stroke-width="6"/></g>`;
const ghostLincoln = (x, op = .75) => `<g opacity="${op}" class="pop">${at(x, 1460, .9, lincoln('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}${hat(x, 782, .7)}</g>`;
const say = (x, y, a, b) => `<g transform="translate(${x},${y})"><g class="pop"><rect x="-420" y="-120" width="840" height="230" rx="50" fill="#fff" stroke="${O}" stroke-width="8"/><path d="M60 108 L20 190 L130 108Z" fill="#fff" stroke="${O}" stroke-width="8" stroke-linejoin="round"/><rect x="40" y="96" width="100" height="16" fill="#fff"/>${T(0, -20, a, 56, '#263238')}${T(0, 60, b, 56, '#c62828')}</g></g>`;

const scenes = [];
scenes.push({ narration: 'অদৃশ্য সভার কথা মনে আছে? কয়েক মাস পর সভার মানুষগুলো এতই জীবন্ত মনে হতে লাগল যে হিল একটু ভয় পেয়ে গেলেন।',
  svg: svg(``, `${night()}${moon(880, 380)}<g opacity=".85">${Array.from({ length: 5 }, (_, i) => at(120 + i * 105, 1160, .36, guest(i)('stand', { mouth: 'smile', brows: 'normal', px: 0 }))).join('')}</g>${at(820, 1460, .85, hill('stand', { mouth: 'o', brows: 'up', px: -8 }))}
${P.label(540, 200, 'একটু ভয়!', { fill: '#e53935', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'তাই কয়েক মাস তিনি সভা বসানো পুরো বন্ধ রাখলেন।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#eceff1"/><rect x="-800" y="1330" width="2680" height="590" fill="#90a4ae" stroke="${O}" stroke-width="6"/><g transform="translate(540,560)"><g class="pop"><rect x="-240" y="-130" width="480" height="260" rx="24" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, -30, 'সভা', 70, '#455a64')}${T(0, 70, 'বন্ধ', 96, '#c62828')}</g></g>${at(540, 1460, .9, hill('hips', { mouth: 'hmm', brows: 'think', px: 0 }))}
${P.label(540, 200, 'কয়েক মাস বিরতি', { fill: '#455a64', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'তারপর এক রাতে হঠাৎ তাঁর ঘুম ভেঙে গেল।',
  svg: svg(``, `${night()}${win(540, 560)}${bed(270)}${at(760, 1460, .85, hill('stand', { mouth: 'o', brows: 'up', px: -6 }))}
${P.label(540, 200, 'হঠাৎ ঘুম ভাঙল', { fill: '#ffca28', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'হিল লিখেছেন, তাঁর মনে হলো বিছানার পাশে দাঁড়িয়ে আছেন আব্রাহাম লিংকন।',
  svg: svg(``, `${night()}${P.rays(330, 900, '#9fa8da', .22)}${bed(-60)}${ghostLincoln(330)}${at(820, 1460, .8, hill('stand', { mouth: 'o', brows: 'up', px: -10 }))}
${P.label(540, 200, 'আব্রাহাম লিংকন!', { fill: '#7e57c2', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'লিংকন যেন বললেন, সামনে কঠিন সময় আসছে, তখন পৃথিবীর তোমার কাজের দরকার হবে। ফিরে যাও তোমার কাজে।',
  svg: svg(``, `${night()}${say(540, 500, 'সামনে কঠিন সময়,', 'ফিরে যাও তোমার কাজে')}${ghostLincoln(300)}${at(820, 1460, .8, hill('think', { mouth: 'hmm', brows: 'think', px: -8 }))}
${P.label(540, 200, 'লিংকনের কথা', { fill: '#ffca28', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'হিল আবার নতুন উৎসাহে কাজে ফিরলেন, মন দিলেন লেখায়।',
  svg: svg(``, `<defs>${P.grad('q6', '#fff8e1', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q6)"/><rect x="-800" y="1330" width="2680" height="590" fill="#ffcc80" stroke="${O}" stroke-width="6"/><g transform="translate(540,580)"><g class="pop"><rect x="-200" y="-150" width="400" height="300" rx="14" fill="#fff" stroke="${O}" stroke-width="8"/>${[-80, -20, 40, 100].map(y => `<line x1="-140" y1="${y}" x2="140" y2="${y}" stroke="#90a4ae" stroke-width="10" stroke-linecap="round"/>`).join('')}<path d="M170 -170 L230 -110 L60 60 L20 70 L30 30Z" fill="#ffca28" stroke="${O}" stroke-width="6"/></g></g>${at(540, 1460, .9, hill('point', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'আবার কাজে', { fill: '#e65100', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'হিল নিজেই বলেছেন, এটা স্বপ্ন ছিল না কল্পনা, তিনি জানেন না। তবে সেই রাত থেকে তিনি পেলেন নতুন সাহস।',
  svg: svg(``, `<defs>${P.grad('q7', '#e8f5e9', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q7)"/>${P.rays(540, 560, '#a5d6a7', .3)}<rect x="-800" y="1330" width="2680" height="590" fill="#81c784" stroke="${O}" stroke-width="6"/>
<g transform="translate(540,560)"><g class="pop">${P.burst(0, 0, 170, '#43a047')}${T(0, 24, 'নতুন সাহস', 56, '#fff')}</g></g>${at(540, 1460, .9, hill('hips', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'স্বপ্ন না কল্পনা?', { fill: '#2e7d32', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'ভেতরের প্রেরণা যেখান থেকেই আসুক, তাকে কাজে লাগান। লিংকনের সেই রাতের গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, hill('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'সেই রাতের গল্প শেষ', { fill: '#4e342e', rot: -2, delay: .2, fs: 64 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'লিংকন এলেন বিছানার পাশে', series: 'সাফল্যের গল্প · পর্ব ১৯', episode: 19, scientist: 'নেপোলিয়ন হিল', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'এক রাতে ঘুম ভেঙে নেপোলিয়ন হিলের মনে হলো বিছানার পাশে দাঁড়িয়ে আছেন আব্রাহাম লিংকন, বলছেন কাজে ফিরে যেতে। সেই রাত থেকে তিনি পেলেন নতুন সাহস।' }, scenes);
console.log('ep43:', scenes.length, 'scenes');
