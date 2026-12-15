// সাফল্যের গল্প · পর্ব ৩৪: সত্যের জন্য বিষ পান করলেন সক্রেটিস. Retold in our own words from well-known facts: in ancient
// Athens Socrates questioned people in the marketplace and taught the young to think for themselves; powerful men grew angry
// and in 399 BC he was tried and sentenced to drink hemlock. His friend Crito offered to help him escape; he refused, saying
// he would not abandon what he had taught, and calmly drank the cup. His ideas still live, some 2,400 years later.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const soc = person({ skin: '#e8b98e', hair: 'bald', hairColor: '#e0e0e0', beard: 'long', beardColor: '#eeeeee', outfit: 'robe', cloth: '#f4f1e8', legsColor: '#8d6e63' });
const yth = i => person({ skin: ['#f3c9a0', '#e8b98e', '#f6d2b0'][i % 3], hair: ['short', 'short', 'long'][i % 3], hairColor: ['#3e2723', '#212121', '#5d4037'][i % 3], outfit: 'tunic', cloth: ['#1565c0', '#2e7d32', '#ef6c00'][i % 3], legsColor: '#6d4c41' });
const big = i => person({ skin: ['#f6d2b0', '#e8b98e'][i % 2], hair: ['short', 'bald'][i % 2], hairColor: ['#212121', '#9e9e9e'][i % 2], beard: 'short', beardColor: ['#212121', '#9e9e9e'][i % 2], outfit: 'robe', cloth: ['#6a1b9a', '#b71c1c'][i % 2], legsColor: '#4e342e' });
const crito = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#5d4037', beard: 'short', beardColor: '#5d4037', outfit: 'tunic', cloth: '#00695c', legsColor: '#6d4c41' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const bubble = (x, y, t, c, w = 560) => `<g transform="translate(${x},${y})"><g class="pop"><rect x="${-w / 2}" y="-90" width="${w}" height="180" rx="45" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 26, t, 80, c)}</g></g>`;
const cup = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-90 -80 L90 -80 Q80 30 0 50 Q-80 30 -90 -80Z" fill="#a1887f" stroke="${O}" stroke-width="7"/><rect x="-14" y="48" width="28" height="60" fill="#a1887f" stroke="${O}" stroke-width="6"/><ellipse cx="0" cy="112" rx="70" ry="16" fill="#a1887f" stroke="${O}" stroke-width="6"/><ellipse cx="0" cy="-80" rx="90" ry="18" fill="#558b2f" stroke="${O}" stroke-width="6"/></g>`;
const cols = (y) => [-560, -300, 80, 1000, 1380, 1640].map(x => `<rect x="${x}" y="${y - 700}" width="90" height="700" fill="#f5f0e1" stroke="${O}" stroke-width="6"/>`).join('') + `<rect x="-800" y="${y - 760}" width="2680" height="70" fill="#ede4cc" stroke="${O}" stroke-width="6"/>`;

const scenes = [];
scenes.push({ narration: 'প্রায় আড়াই হাজার বছর আগে, গ্রিসের এথেন্স শহর। বাজারে ঘুরে বেড়াতেন এক বুড়ো মানুষ, সক্রেটিস। কাজ তাঁর একটাই, প্রশ্ন করা।',
  svg: svg(``, `${bg('#e3f2fd', '#e9d9b8')}${P.greekTown(1330)}${at(540, 1460, .85, soc('point', { mouth: 'smile', brows: 'up', px: 0 }))}
${P.label(540, 200, 'প্রশ্নের মানুষ', { fill: '#1565c0', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'তিনি তরুণদের জিজ্ঞেস করতেন, ন্যায় কী? সাহস কী? এভাবে তিনি তাদের নিজে নিজে ভাবতে শেখাতেন।',
  svg: svg(``, `${bg('#fff8e1', '#e9d9b8')}${cols(1330)}${bubble(540, 540, 'ন্যায় কী?', '#e65100')}${at(220, 1460, .7, soc('offer', { mouth: 'o', brows: 'up', px: 6 }))}${[620, 900].map((x, i) => at(x, 1460, .6, yth(i)('think', { mouth: 'hmm', brows: 'think', px: -6 }))).join('')}
${P.label(540, 200, 'নিজে ভাবতে শেখা', { fill: '#e65100', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'কিন্তু তাঁর প্রশ্নে শহরের ক্ষমতাবান মানুষেরা অস্বস্তিতে পড়লেন। তাঁরা রেগে গেলেন।',
  svg: svg(``, `${bg('#ffebee', '#ef9a9a')}${[230, 850].map((x, i) => at(x, 1460, .75, big(i)('point', { mouth: 'shout', brows: 'angry', px: 0 }))).join('')}${bubble(540, 540, 'থামাও ওকে!', '#c62828', 600)}
${P.label(540, 200, 'ক্ষমতাবানদের রাগ', { fill: '#c62828', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'খ্রিস্টপূর্ব ৩৯৯ সালে তাঁর বিচার বসল। অভিযোগ, তিনি নাকি তরুণদের বিপথে নিচ্ছেন।',
  svg: svg(``, `${bg('#efebe9', '#d7ccc8')}${cols(1330)}${T(540, 420, 'খ্রিস্টপূর্ব ৩৯৯', 80, '#5d4037')}${[100, 300, 780, 980].map((x, i) => at(x, 1500, .5, big(i)('point', { mouth: 'hmm', brows: 'angry', px: 0 }))).join('')}${at(540, 1460, .8, soc('stand', { mouth: 'hmm', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'বিচার', { fill: '#5d4037', rot: -2, delay: .2, fs: 96 })}`) });
scenes.push({ narration: 'রায় হলো কঠিন। তাঁকে বিষের পেয়ালা পান করতে হবে।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#455a64"/><rect x="-800" y="1330" width="2680" height="590" fill="#37474f" stroke="${O}" stroke-width="6"/><g class="pop">${cup(540, 600, 1.4)}</g>${at(540, 1460, .8, soc('stand', { mouth: 'hmm', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'কঠিন রায়', { fill: '#78909c', rot: -2, delay: .2, fs: 90 })}`) });
scenes.push({ narration: 'বন্ধু ক্রিটো এসে বললেন, পালিয়ে যাও! সব ব্যবস্থা করা আছে। সক্রেটিস শান্তভাবে বললেন, না। যা শিখিয়েছি, তা থেকে পালাব না।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#5d4037"/><rect x="-800" y="1330" width="2680" height="590" fill="#4e342e" stroke="${O}" stroke-width="6"/><rect x="380" y="380" width="320" height="300" fill="#3e2723" stroke="${O}" stroke-width="8"/>${[440, 510, 580, 650].map(x => `<line x1="${x}" y1="380" x2="${x}" y2="680" stroke="#9e9e9e" stroke-width="10"/>`).join('')}${at(780, 1460, .72, crito('point', { mouth: 'shout', brows: 'up', px: -6 }))}${at(280, 1460, .8, soc('hips', { mouth: 'smile', brows: 'normal', px: 6 }))}<g transform="translate(280,700)"><g class="pop">${P.burst(0, 0, 90, '#ffca28')}${T(0, 30, 'না', 76, '#4e342e')}</g></g>
${P.label(540, 200, 'পালালেন না', { fill: '#ffcc80', rot: -2, delay: .2, fs: 86 })}`) });
scenes.push({ narration: 'বন্ধুদের সামনে শান্ত মনে তিনি পেয়ালা হাতে নিলেন। জীবনের চেয়েও সত্যকে বড় করে দেখলেন।',
  svg: svg(``, `<defs>${P.grad('q7', '#fff3e0', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q7)"/>${P.rays(540, 640, '#ffe0b2', .3)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffe0b2" stroke="${O}" stroke-width="6"/>${at(540, 1460, .85, soc('hold', { mouth: 'smile', brows: 'normal', px: 0 }, cup(0, -440, .55)))}${[120, 960].map((x, i) => at(x, 1460, .6, yth(i)('stand', { mouth: 'frown', brows: 'up', px: 0 }))).join('')}
${P.label(540, 200, 'সত্যের জন্য', { fill: '#e65100', rot: -2, delay: .2, fs: 88 })}`) });
scenes.push({ narration: 'আড়াই হাজার বছর পরেও সক্রেটিসের প্রশ্ন আর ভাবনা বেঁচে আছে। সত্যে অটল থাকুন, সেটাই আসল জয়। গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, soc('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'সত্যে অটল থাকুন', { fill: '#4e342e', rot: -2, delay: .2, fs: 72 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'সত্যের জন্য সক্রেটিস', series: 'সাফল্যের গল্প · পর্ব ৩৪', episode: 34, scientist: 'সক্রেটিস', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'প্রশ্ন করে তরুণদের ভাবতে শেখাতেন এথেন্সের সক্রেটিস। বিচারে বিষের পেয়ালার রায় হলো, পালানোর সুযোগও পেলেন, তবু সত্য থেকে পালালেন না।' }, scenes);
console.log('ep58:', scenes.length, 'scenes');
