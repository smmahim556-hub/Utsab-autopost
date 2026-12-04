// সাফল্যের গল্প · পর্ব ১৩: শূন্য থেকে আবার শীর্ষে, এডি ক্যান্টর. From 'Think and Grow Rich' (owner's book), retold in our own words.
// As the book tells it: the entertainer Eddie Cantor lost all his money in the 1929 stock-market crash, but he still had
// persistence and courage; with those he came back and again earned a very large weekly income.
// Hill's point: money can be lost, persistence and courage cannot be taken away.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const ed = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#3e2723', outfit: 'coat', cloth: '#1565c0', legsColor: '#0d47a1' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const floor = (c = '#8d6e63') => `<rect x="-800" y="1330" width="2680" height="590" fill="${c}" stroke="${O}" stroke-width="6"/>`;
const room = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/>${floor(f)}`;
const stage = `<rect x="-800" width="2680" height="1920" fill="#4a148c"/>${[-700, 1380].map(x => `<rect x="${x}" y="0" width="400" height="1330" fill="#c62828" stroke="${O}" stroke-width="6"/>`).join('')}<path d="M-800 0 L1880 0 L1880 160 Q540 260 -800 160Z" fill="#c62828" stroke="${O}" stroke-width="6"/>${floor('#8d6e63')}`;
const crowd = `${Array.from({ length: 12 }, (_, i) => `<circle cx="${-500 + i * 180}" cy="1760" r="70" fill="#311b92" stroke="${O}" stroke-width="5"/>`).join('')}`;
const chart = `<g transform="translate(540,600)"><rect x="-380" y="-240" width="760" height="480" fill="#fff" stroke="${O}" stroke-width="7"/><path d="M-320 -160 L-120 -120 L40 -40 L160 120 L320 190" stroke="#c62828" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M290 150 L330 200 L270 210" fill="#c62828"/>${T(0, -180, '১৯২৯: শেয়ারবাজার ধস', 50, '#c62828')}</g>`;
const bag = (x, y, t, c) => `<g transform="translate(${x},${y}) scale(1.6)"><path d="M-110 -60 Q-140 120 0 130 Q140 120 110 -60Z" fill="${c}" stroke="${O}" stroke-width="7"/><path d="M-60 -60 L-90 -120 L90 -120 L60 -60Z" fill="${c}" stroke="${O}" stroke-width="7"/>${T(0, 60, t, 70, '#fff')}</g>`;
const heart = (x, y, t, c) => `<g transform="translate(${x},${y})"><rect x="-170" y="-90" width="340" height="180" rx="40" fill="${c}" stroke="${O}" stroke-width="7"/>${T(0, 24, t, 64, '#fff')}</g>`;
const mic = (x, y) => `<g transform="translate(${x},${y})"><rect x="-55" y="-150" width="110" height="170" rx="55" fill="#9e9e9e" stroke="${O}" stroke-width="7"/><path d="M-55 -80 L55 -80 M-55 -40 L55 -40" stroke="${O}" stroke-width="5"/><path d="M0 20 L0 330 M-110 330 L110 330" stroke="${O}" stroke-width="14"/></g>`;
const radio = `<g transform="translate(540,560)"><rect x="-220" y="-150" width="440" height="300" rx="40" fill="#8d6e63" stroke="${O}" stroke-width="7"/><circle cx="-80" cy="0" r="90" fill="#d7ccc8" stroke="${O}" stroke-width="6"/><circle cx="130" cy="-40" r="30" fill="#ffd54f" stroke="${O}" stroke-width="5"/><circle cx="130" cy="60" r="30" fill="#ffd54f" stroke="${O}" stroke-width="5"/></g>`;
const star = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -110 L32 -34 L110 -34 L46 14 L70 92 L0 46 L-70 92 L-46 14 L-110 -34 L-32 -34Z" fill="#ffd54f" stroke="${O}" stroke-width="6" stroke-linejoin="round"/></g>`;

const scenes = [];
scenes.push({ narration: 'এডি ক্যান্টর ছিলেন জনপ্রিয় গায়ক আর কৌতুক অভিনেতা। দর্শকেরা তাঁকে খুব ভালোবাসত।',
  svg: svg(``, `${stage}${P.rays(540, 600, '#fff59d', .25)}${at(540, 1420, .95, ed('hips', { mouth: 'grin', brows: 'up', px: 0 }), '')}${crowd}
${P.label(540, 260, 'জনপ্রিয় শিল্পী', { fill: '#1565c0', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'আয়ের বড় অংশ তিনি শেয়ারবাজারে রেখেছিলেন। তারপর এল উনিশশো উনত্রিশ সালের সেই বড় ধস।',
  svg: svg(``, `${room('#eceff1', '#90a4ae')}${chart}${at(540, 1460, .8, ed('stand', { mouth: 'o', brows: 'up', px: 0 }), '')}
${P.label(540, 200, 'হঠাৎ ধস', { fill: '#c62828', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'এক ধাক্কায় তাঁর সব টাকা চলে গেল। যা জমিয়েছিলেন, কিছুই রইল না।',
  svg: svg(``, `${room('#cfd8dc', '#78909c')}<g class="pop">${bag(540, 470, '০', '#795548')}</g>${at(540, 1460, .85, ed('think', { mouth: 'frown', brows: 'think', px: 0 }), '')}
${P.label(540, 200, 'সব টাকা শেষ', { fill: '#455a64', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'কিন্তু দুটো জিনিস কেউ কেড়ে নিতে পারেনি: তাঁর সাহস আর লেগে থাকার জেদ।',
  svg: svg(``, `<defs>${P.grad('c4', '#e8f5e9', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#c4)"/>${floor('#a5d6a7')}<g class="pop">${heart(250, 560, 'সাহস', '#e53935')}</g><g class="pop" style="animation-delay:.3s">${heart(830, 560, 'জেদ', '#2e7d32')}</g>${at(540, 1460, .85, ed('hips', { mouth: 'grin', brows: 'angry', px: 0 }), '')}
${P.label(540, 200, 'যা হারায়নি', { fill: '#2e7d32', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'তিনি আবার শুরু করলেন। নতুন যুগের মাধ্যম রেডিওতে গান আর হাসির অনুষ্ঠান নিয়ে হাজির হলেন।',
  svg: svg(``, `<defs>${P.grad('c5', '#fff8e1', '#ffecb3')}</defs><rect x="-800" width="2680" height="1920" fill="url(#c5)"/>${floor('#a1887f')}${radio}${mic(820, 1130)}${at(420, 1460, .85, ed('point', { mouth: 'shout', brows: 'up', px: 6 }), '')}
${P.label(540, 200, 'রেডিওতে শুরু', { fill: '#e65100', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'ঘরে ঘরে মানুষ তাঁর অনুষ্ঠান শুনতে লাগল। নাম ছড়িয়ে পড়ল আগের চেয়েও বেশি।',
  svg: svg(``, `<defs>${P.grad('c6', '#e3f2fd', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#c6)"/>${floor('#90a4ae')}${[180, 540, 900].map((x, i) => `<g class="pop" style="animation-delay:${i * .2}s"><g transform="translate(${x},560) scale(.5)">${radio.replace('translate(540,560)', 'translate(0,0)')}</g></g>`).join('')}${at(540, 1460, .85, ed('offer', { mouth: 'grin', brows: 'up', px: 0 }), '')}
${P.label(540, 200, 'ঘরে ঘরে এডি', { fill: '#1565c0', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'অল্প দিনেই তিনি আবার শীর্ষে উঠলেন। প্রতি সপ্তাহে আয় করতে লাগলেন বিপুল টাকা।',
  svg: svg(``, `<defs>${P.grad('c7', '#fff3e0', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#c7)"/>${P.rays(540, 650, '#ffcc80', .32)}${floor('#bcaaa4')}
<g class="pop">${bag(540, 450, '৳', '#2e7d32')}</g><g class="pop" style="animation-delay:.3s">${star(200, 460, .8)}</g><g class="pop" style="animation-delay:.5s">${star(880, 460, .8)}</g>
${at(540, 1460, .85, ed('point', { mouth: 'grin', brows: 'up', px: 0 }), '')}
${P.label(540, 200, 'আবার শীর্ষে', { fill: '#e65100', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'টাকা হারালে আবার ফেরানো যায়, কিন্তু সাহস হারালে নয়। এডির গল্প এখানেই শেষ।', caption: 'এডির গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('c8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#c8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, ed('stand', { mouth: 'smile', brows: 'normal', px: 0 }), '')}
${P.label(540, 200, 'এডির গল্প শেষ', { fill: '#4e342e', rot: -2, delay: .2, fs: 68 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'শূন্য থেকে আবার শীর্ষে', series: 'সাফল্যের গল্প · পর্ব ১৩', episode: 13, scientist: 'এডি ক্যান্টর', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: '১৯২৯ সালের শেয়ারবাজার ধসে সব টাকা হারালেন শিল্পী এডি ক্যান্টর। কিন্তু সাহস আর জেদ নিয়ে রেডিওতে নতুন করে শুরু করে আবার উঠলেন শীর্ষে।' }, scenes);
console.log('ep37:', scenes.length, 'scenes');
