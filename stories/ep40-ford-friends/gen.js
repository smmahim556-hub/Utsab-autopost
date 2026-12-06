// সাফল্যের গল্প · পর্ব ১৬: ফোর্ডের বন্ধুদের দল. From the owner's book list (Think and Grow Rich), retold in our own words.
// Hill's example of the master mind: Henry Ford started with little money and little schooling, but kept close company with
// great minds of his day such as Thomas Edison, Harvey Firestone, John Burroughs and Luther Burbank; they met, travelled and
// shared ideas, and Ford drew on their knowledge and experience. Hill's point: join minds with others who share your goal.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const ford = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#9e9e9e', outfit: 'coat', cloth: '#37474f', legsColor: '#263238' });
const edison = person({ skin: '#f6d2b0', hair: 'short', hairColor: '#eeeeee', outfit: 'coat', cloth: '#212121', legsColor: '#212121' });
const fire = person({ skin: '#e8b98f', hair: 'bald', hairColor: '#757575', outfit: 'coat', cloth: '#5d4037', legsColor: '#3e2723' });
const burr = person({ skin: '#f6d2b0', hair: 'bald', hairColor: '#eeeeee', beard: 'long', beardColor: '#eeeeee', outfit: 'coat', cloth: '#2e7d32', legsColor: '#1b5e20' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const floor = (c = '#8d6e63') => `<rect x="-800" y="1330" width="2680" height="590" fill="${c}" stroke="${O}" stroke-width="6"/>`;
const room = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/>${floor(f)}`;
const car = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-90" width="400" height="110" rx="20" fill="#212121" stroke="${O}" stroke-width="7"/><rect x="-110" y="-190" width="220" height="110" rx="14" fill="#424242" stroke="${O}" stroke-width="7"/><circle cx="-120" cy="30" r="55" fill="#616161" stroke="${O}" stroke-width="7"/><circle cx="120" cy="30" r="55" fill="#616161" stroke="${O}" stroke-width="7"/></g>`;
const bulb = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-40" r="80" fill="#fff59d" stroke="${O}" stroke-width="7"/><rect x="-35" y="35" width="70" height="60" fill="#9e9e9e" stroke="${O}" stroke-width="6"/></g>`;
const tyre = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="85" fill="#212121" stroke="${O}" stroke-width="7"/><circle r="38" fill="#9e9e9e" stroke="${O}" stroke-width="6"/></g>`;
const leaf = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 90 Q-110 -10 0 -100 Q110 -10 0 90Z" fill="#66bb6a" stroke="${O}" stroke-width="7"/><path d="M0 90 L0 -80" stroke="${O}" stroke-width="5"/></g>`;
const tent = `<path d="M-120 1330 L180 820 L480 1330Z" fill="#ffcc80" stroke="${O}" stroke-width="7"/><path d="M180 820 L180 1330" stroke="${O}" stroke-width="5"/>`;
const fireCamp = `<g transform="translate(540,1380)"><path d="M-60 40 L60 -10 M-60 -10 L60 40" stroke="#5d4037" stroke-width="22"/><path d="M0 -150 Q-60 -60 -30 10 Q0 -30 30 10 Q60 -60 0 -150Z" fill="#ff7043" stroke="${O}" stroke-width="6"/></g>`;

const scenes = [];
scenes.push({ narration: 'হেনরি ফোর্ড শুরু করেছিলেন সামান্য টাকা আর খুব কম লেখাপড়া নিয়ে।',
  svg: svg(``, `${room('#eceff1', '#90a4ae')}${car(540, 540, 1.1)}${at(540, 1460, .9, ford('stand', { mouth: 'hmm', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'ছোট শুরু', { fill: '#455a64', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'কিন্তু তিনি একটা বুদ্ধির কাজ করলেন। নিজের চারপাশে রাখলেন তাঁর সময়ের সেরা কিছু মানুষকে।',
  svg: svg(``, `<defs>${P.grad('f2', '#fff8e1', '#ffecb3')}</defs><rect x="-800" width="2680" height="1920" fill="url(#f2)"/>${floor('#a1887f')}${at(540, 1460, .9, ford('point', { mouth: 'smile', brows: 'up', px: 0 }))}
${P.label(540, 200, 'বুদ্ধির কাজ', { fill: '#e65100', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'একজন ছিলেন বিজ্ঞানী টমাস এডিসন, বৈদ্যুতিক বাল্বের আবিষ্কারক।',
  svg: svg(``, `${room('#263238', '#37474f')}<g class="pop">${bulb(540, 560, 1.3)}</g>${at(540, 1460, .9, edison('offer', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'টমাস এডিসন', { fill: '#f9a825', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'আরেকজন টায়ার ব্যবসায়ী হার্ভে ফায়ারস্টোন। আর ছিলেন প্রকৃতিপ্রেমী লেখক জন বারোজ।',
  svg: svg(``, `${room('#e8f5e9', '#a5d6a7')}<g class="pop">${tyre(260, 560, 1.1)}</g><g class="pop" style="animation-delay:.3s">${leaf(820, 560, 1.2)}</g>${at(300, 1460, .85, fire('stand', { mouth: 'smile', brows: 'normal', px: 6 }))}${at(780, 1460, .85, burr('stand', { mouth: 'smile', brows: 'normal', px: -6 }))}
${P.label(540, 200, 'ফায়ারস্টোন ও বারোজ', { fill: '#2e7d32', rot: -2, delay: .2, fs: 66 })}`) });
scenes.push({ narration: 'এই বন্ধুরা একসঙ্গে ঘুরতে যেতেন, ক্যাম্প করতেন, আর রাতভর আগুনের পাশে বসে আলোচনা করতেন।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#1a237e"/><circle cx="820" cy="380" r="90" fill="#fff9c4" stroke="${O}" stroke-width="6"/>${floor('#33691e')}${tent}${fireCamp}${at(160, 1460, .7, ford('offer', { mouth: 'smile', brows: 'up', px: 6 }))}${at(420, 1460, .7, edison('stand', { mouth: 'grin', brows: 'normal', px: 6 }))}${at(680, 1460, .7, fire('stand', { mouth: 'smile', brows: 'normal', px: -6 }))}${at(930, 1460, .7, burr('think', { mouth: 'hmm', brows: 'think', px: -6 }))}
${P.label(540, 200, 'আগুনের পাশে আড্ডা', { fill: '#e65100', rot: -2, delay: .2, fs: 66 })}`) });
scenes.push({ narration: 'প্রত্যেকের জ্ঞান আর অভিজ্ঞতা মিলে যেন তৈরি হলো এক বড় মস্তিষ্ক।',
  svg: svg(``, `<defs>${P.grad('f6', '#ede7f6', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#f6)"/>${floor('#b39ddb')}<g transform="translate(540,560)"><g class="pop">${P.burst(0, 0, 190, '#7e57c2')}${T(0, 26, 'এক মন', 66, '#fff')}</g></g>${[200, 420, 660, 880].map((x, i) => `<path class="arr" d="M${x} 1000 L${540 + (x - 540) * .3} 780" stroke="${O}" stroke-width="8" stroke-dasharray="20 14"/>`).join('')}${at(200, 1460, .6, ford('stand', { mouth: 'smile', brows: 'up', px: 0 }))}${at(420, 1460, .6, edison('stand', { mouth: 'smile', brows: 'up', px: 0 }))}${at(660, 1460, .6, fire('stand', { mouth: 'smile', brows: 'up', px: 0 }))}${at(880, 1460, .6, burr('stand', { mouth: 'smile', brows: 'up', px: 0 }))}
${P.label(540, 200, 'মিলিত মস্তিষ্ক', { fill: '#5e35b1', rot: -2, delay: .2, fs: 72 })}`) });
scenes.push({ narration: 'সেই সঙ্গ থেকে ফোর্ড শিখলেন অনেক কিছু, আর তাঁর ব্যবসা হয়ে উঠল বিশ্বের অন্যতম বড় প্রতিষ্ঠান।',
  svg: svg(``, `<defs>${P.grad('f7', '#fff3e0', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#f7)"/>${P.rays(540, 600, '#ffcc80', .32)}${floor('#bcaaa4')}${[180, 540, 900].map((x, i) => `<g class="pop" style="animation-delay:${i * .2}s">${car(x, 640, .6)}</g>`).join('')}${at(540, 1460, .9, ford('point', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'বিশাল সাফল্য', { fill: '#e65100', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'বড় হতে চাইলে নিজের চারপাশে রাখুন জ্ঞানী আর ইতিবাচক মানুষ। ফোর্ডের বন্ধুদের গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('f8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#f8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, ford('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'ফোর্ডের গল্প শেষ', { fill: '#4e342e', rot: -2, delay: .2, fs: 66 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'ফোর্ডের বন্ধুদের দল', series: 'সাফল্যের গল্প · পর্ব ১৬', episode: 16, scientist: 'হেনরি ফোর্ড', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'অল্প টাকা আর কম লেখাপড়া নিয়ে শুরু করা হেনরি ফোর্ড চারপাশে রেখেছিলেন এডিসন, ফায়ারস্টোনের মতো সেরা মানুষদের। সেই সঙ্গই তাঁকে বড় করেছিল।' }, scenes);
console.log('ep40:', scenes.length, 'scenes');
