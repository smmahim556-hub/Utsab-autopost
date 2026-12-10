// সাফল্যের গল্প · পর্ব ২৪: এডিসনের ১০ হাজার ব্যর্থতা. From the owner's book list (Think and Grow Rich, "Persistence"),
// retold in our own words. Hill writes that Edison failed some ten thousand times before he made the electric lamp work,
// and that he treated each failure as one more way that does not work. Hill's point: persistence turns failure into success.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const edison = person({ skin: '#f6d2b0', hair: 'short', hairColor: '#eeeeee', outfit: 'coat', cloth: '#212121', legsColor: '#212121' });
const helper = person({ skin: '#e8b98e', hair: 'short', hairColor: '#3e2723', outfit: 'coat', cloth: '#5d4037', legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const bulb = (x, y, s = 1, lit = false, broken = false) => `<g transform="translate(${x},${y}) scale(${s})">${lit ? `<circle r="150" fill="#fff59d" opacity=".55"/>` : ''}<path d="M-50 60 Q-110 0 -110 -60 A110 110 0 1 1 110 -60 Q110 0 50 60Z" fill="${lit ? '#fff9c4' : '#eceff1'}" stroke="${O}" stroke-width="6"/><rect x="-50" y="60" width="100" height="50" fill="#90a4ae" stroke="${O}" stroke-width="5"/><path d="M-20 -30 Q0 -70 20 -30" fill="none" stroke="${lit ? '#ff7043' : '#78909c'}" stroke-width="6"/>${broken ? `<path d="M-60 -120 L-20 -60 L-50 -20 L0 20" fill="none" stroke="${O}" stroke-width="6"/>` : ''}</g>`;
const table = `<rect x="-800" y="1150" width="2680" height="40" fill="#8d6e63" stroke="${O}" stroke-width="6"/>`;
const counter = (x, y, n, c = '#c62828') => `<g transform="translate(${x},${y})"><g class="pop"><rect x="-230" y="-90" width="460" height="180" rx="30" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 30, n, 92, c)}</g></g>`;

const scenes = [];
scenes.push({ narration: 'টমাস এডিসন চাইছিলেন এমন একটা বৈদ্যুতিক বাতি বানাতে, যা ঘণ্টার পর ঘণ্টা জ্বলবে।',
  svg: svg(``, `${bg('#263238', '#37474f')}${P.stars(20)}<g class="pop">${bulb(540, 470, 1.15, false)}</g>${at(540, 1460, .9, edison('think', { mouth: 'hmm', brows: 'think', px: 0 }))}
${P.label(540, 200, 'জ্বলবে কি?', { fill: '#ffca28', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'তিনি একটার পর একটা জিনিস দিয়ে চেষ্টা করলেন। বাতি হয় জ্বলে না, নয়তো মুহূর্তেই পুড়ে যায়।',
  svg: svg(``, `${bg('#eceff1', '#90a4ae')}${table}${[120, 290, 790, 960].map((x, i) => `<g class="pop" style="animation-delay:${i * .12}s">${bulb(x, 1030, .55, false, true)}</g>`).join('')}${at(540, 1460, .8, edison('hips', { mouth: 'frown', brows: 'think', px: 0 }))}
${P.label(540, 200, 'আবার ব্যর্থ', { fill: '#c62828', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'হিল লিখেছেন, এভাবে প্রায় দশ হাজার বার চেষ্টা ব্যর্থ হয়েছিল।',
  svg: svg(``, `${bg('#ffebee', '#ef9a9a')}${counter(540, 580, '১০,০০০')}${at(540, 1460, .9, edison('stand', { mouth: 'hmm', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'দশ হাজার বার!', { fill: '#c62828', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'একজন সহকারী হতাশ হয়ে বললেন, এত ব্যর্থতা, এবার থামলে হয় না?',
  svg: svg(``, `${bg('#fff8e1', '#ffcc80')}<g transform="translate(540,520)"><g class="pop"><rect x="-340" y="-90" width="680" height="180" rx="45" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 22, 'এবার থামলে হয় না?', 60, '#455a64')}</g></g>${at(280, 1460, .8, helper('offer', { mouth: 'frown', brows: 'up', px: 8 }))}${at(800, 1460, .85, edison('stand', { mouth: 'smile', brows: 'normal', px: -8 }))}
${P.label(540, 200, 'হতাশ সহকারী', { fill: '#e65100', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'এডিসন হাসলেন। প্রতিটা ব্যর্থতা মানে তিনি শিখলেন আরও একটা পথ, যেটা কাজ করে না।',
  svg: svg(``, `${bg('#e3f2fd', '#90caf9')}<g transform="translate(540,560)"><g class="pop"><rect x="-320" y="-130" width="640" height="260" rx="30" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, -20, 'ব্যর্থতা নয়,', 62, '#455a64')}${T(0, 70, 'একটা শিক্ষা', 72, '#1565c0')}</g></g>${at(540, 1460, .9, edison('point', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'এডিসনের উত্তর', { fill: '#1565c0', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'তিনি থামলেন না। একের পর এক নতুন চেষ্টা চলতেই থাকল।',
  svg: svg(``, `${bg('#ede7f6', '#b39ddb')}${table}${[260, 540, 820].map((x, i) => `<g class="pop" style="animation-delay:${i * .2}s">${bulb(x, 1030, .6, false)}</g>`).join('')}${at(540, 1460, .8, edison('point', { mouth: 'shout', brows: 'angry', px: 0 }))}
${P.label(540, 200, 'থামা নেই', { fill: '#4527a0', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'অবশেষে একদিন বাতিটা জ্বলে উঠল, আর জ্বলতেই থাকল। পৃথিবী পেল বৈদ্যুতিক আলো।',
  svg: svg(``, `<defs>${P.grad('q7', '#fffde7', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q7)"/>${P.rays(540, 600, '#ffe082', .4)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffcc80" stroke="${O}" stroke-width="6"/><g class="pop">${bulb(540, 470, 1.15, true)}</g>${at(540, 1460, .9, edison('hips', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'জ্বলে উঠল!', { fill: '#e65100', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'ব্যর্থতা থেকে শিখুন, কিন্তু থামবেন না। এডিসনের দশ হাজার ব্যর্থতার গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, edison('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'হাল ছাড়বেন না', { fill: '#4e342e', rot: -2, delay: .2, fs: 72 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'এডিসনের ১০ হাজার ব্যর্থতা', series: 'সাফল্যের গল্প · পর্ব ২৪', episode: 24, scientist: 'টমাস এডিসন', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'বৈদ্যুতিক বাতি বানাতে গিয়ে প্রায় দশ হাজার বার ব্যর্থ হয়েছিলেন টমাস এডিসন। প্রতিটা ব্যর্থতাকে শিক্ষা ধরে তিনি থামেননি, আর শেষে জ্বলে উঠল আলো।' }, scenes);
console.log('ep48:', scenes.length, 'scenes');
