// সাফল্যের গল্প · পর্ব ১১: সব হারিয়ে ফিরে আসা ডব্লিউ সি ফিল্ডস. From 'Think and Grow Rich' (owner's book), retold in our own words.
// As the book tells it: the comedian W. C. Fields lost all his money in the crash; he had no income and no job, and his old
// line of work (vaudeville stage) was gone; he was past sixty; he was so eager to come back that he offered to work without
// pay in a new field, the movies; on top of that he fell and hurt his neck; many would have quit there, but he kept on,
// sure the breaks would come, and they did. Hill's point: persistence; a comeback does not depend on chance.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const wc = person({ skin: '#f6cfa6', hair: 'bald', hairColor: '#9e9e9e', outfit: 'coat', cloth: '#5d4037', legsColor: '#3e2723' });
const boss = person({ skin: '#e0ac69', hair: 'short', hairColor: '#212121', outfit: 'coat', cloth: '#263238', legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const floor = (c = '#8d6e63') => `<rect x="-800" y="1330" width="2680" height="590" fill="${c}" stroke="${O}" stroke-width="6"/>`;
const stage = (lit = true) => `<rect x="-800" width="2680" height="1920" fill="${lit ? '#4a148c' : '#263238'}"/>${[-700, 1380].map(x => `<rect x="${x}" y="0" width="400" height="1330" fill="${lit ? '#c62828' : '#4e342e'}" stroke="${O}" stroke-width="6"/>`).join('')}<path d="M-800 0 L1880 0 L1880 160 Q540 260 -800 160Z" fill="${lit ? '#c62828' : '#4e342e'}" stroke="${O}" stroke-width="6"/>${floor(lit ? '#8d6e63' : '#4e342e')}`;
const crowd = `${Array.from({ length: 12 }, (_, i) => `<circle cx="${-500 + i * 180}" cy="1760" r="70" fill="#311b92" stroke="${O}" stroke-width="5"/>`).join('')}`;
const chart = `<g transform="translate(540,760)"><rect x="-380" y="-260" width="760" height="520" fill="#fff" stroke="${O}" stroke-width="7"/><path d="M-320 -180 L-120 -140 L40 -60 L160 120 L320 220" stroke="#c62828" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M290 180 L330 230 L270 240" fill="#c62828"/>${T(0, -200, 'শেয়ারবাজার ধস', 52, '#c62828')}</g>`;
const wallet = `<g transform="translate(540,1050)"><rect x="-160" y="-90" width="320" height="180" rx="20" fill="#795548" stroke="${O}" stroke-width="7"/>${T(0, 25, 'খালি', 64, '#fff')}</g>`;
const camera = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-90" width="240" height="160" rx="16" fill="#212121" stroke="${O}" stroke-width="6"/><circle cx="-60" cy="-130" r="55" fill="#424242" stroke="${O}" stroke-width="6"/><circle cx="70" cy="-130" r="55" fill="#424242" stroke="${O}" stroke-width="6"/><rect x="120" y="-40" width="90" height="60" fill="#616161" stroke="${O}" stroke-width="5"/><path d="M-20 70 L-90 300 M20 70 L90 300 M0 70 L0 300" stroke="${O}" stroke-width="10"/></g>`;
const studio = `<defs>${P.grad('st', '#fff8e1', '#ffecb3')}</defs><rect x="-800" width="2680" height="1920" fill="url(#st)"/>${floor('#a1887f')}`;
const star = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -110 L32 -34 L110 -34 L46 14 L70 92 L0 46 L-70 92 L-46 14 L-110 -34 L-32 -34Z" fill="#ffd54f" stroke="${O}" stroke-width="6" stroke-linejoin="round"/></g>`;

const scenes = [];
scenes.push({ narration: 'ডব্লিউ সি ফিল্ডস ছিলেন নামকরা কৌতুক অভিনেতা। মঞ্চে উঠলেই হাসিতে ফেটে পড়ত দর্শক।',
  svg: svg(``, `${stage(true)}${P.rays(540, 600, '#fff59d', .25)}${at(540, 1420, .95, wc('hips', { mouth: 'grin', brows: 'up', px: 0 }), '')}${crowd}
${P.label(540, 260, 'মঞ্চের রাজা', { fill: '#6a1b9a', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'তারপর হঠাৎ শেয়ারবাজারে বড় ধস। ফিল্ডসের জমানো সব টাকা এক ধাক্কায় শেষ।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#eceff1"/>${floor('#90a4ae')}${chart}${at(540, 1460, .7, wc('stand', { mouth: 'o', brows: 'up', px: 0 }), '')}
${P.label(540, 200, 'সব টাকা শেষ', { fill: '#c62828', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'আয় নেই, কাজ নেই। আর যে মঞ্চে তিনি অভিনয় করতেন, সেই মঞ্চের যুগও তখন শেষ।',
  svg: svg(``, `${stage(false)}${wallet}${at(540, 1460, .8, wc('think', { mouth: 'frown', brows: 'think', px: 0 }), '')}
${P.label(540, 260, 'কাজ নেই, টাকা নেই', { fill: '#455a64', rot: -2, delay: .2, fs: 70 })}`) });
scenes.push({ narration: 'বয়সও তখন ষাট পেরিয়েছে। অনেকে ভাবল, ফিল্ডসের দিন ফুরিয়েছে।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#cfd8dc"/>${floor('#90a4ae')}<g transform="translate(540,600)"><circle r="170" fill="#fff" stroke="${O}" stroke-width="7"/>${T(0, 40, '৬০+', 110, '#455a64')}</g>${at(540, 1460, .85, wc('stand', { mouth: 'hmm', brows: 'normal', px: 0 }), '')}
${P.label(540, 200, 'দিন কি ফুরাল?', { fill: '#455a64', rot: -2, delay: .2, fs: 72 })}`) });
scenes.push({ narration: 'কিন্তু ফিল্ডস নতুন কাজ খুঁজলেন: সিনেমা। ফিরে আসার জন্য এতটাই আগ্রহী ছিলেন যে বিনা পয়সায় কাজ করতে চাইলেন।',
  svg: svg(``, `${studio}${camera(-60, 1100, 1)}${at(380, 1460, .85, wc('offer', { mouth: 'smile', brows: 'up', px: 6 }), '')}${at(820, 1460, .85, boss('stand', { mouth: 'o', brows: 'up', px: -6 }), '')}
${P.label(540, 200, 'বিনা পয়সায় কাজ', { fill: '#e65100', rot: -2, delay: .2, fs: 72 })}`) });
scenes.push({ narration: 'তার ওপর একদিন পড়ে গিয়ে ঘাড়ে চোট পেলেন। অনেকেই এখানে হাল ছেড়ে দিত।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#e3f2fd"/>${floor('#90a4ae')}<g transform="translate(540,640)"><g class="pop">${P.burst(0, 0, 130, '#ef5350')}${T(0, 26, 'উফ!', 72, '#fff')}</g></g>${at(540, 1460, .85, wc('stand', { mouth: 'shout', brows: 'up', px: 0 }), '')}
${P.label(540, 200, 'ঘাড়ে চোট', { fill: '#c62828', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'ফিল্ডস থামলেন না। জানতেন, লেগে থাকলে সুযোগ একদিন আসবেই।',
  svg: svg(``, `${studio}${camera(-60, 1100, 1)}${at(600, 1460, .9, wc('hips', { mouth: 'grin', brows: 'angry', px: -6 }), '')}
${P.label(540, 200, 'লেগে থাকা', { fill: '#2e7d32', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'আর সুযোগ এলও। সিনেমায় তিনি হয়ে উঠলেন বড় তারকা, আগের চেয়েও বেশি নাম আর টাকা।',
  svg: svg(``, `<defs>${P.grad('f8', '#fff3e0', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#f8)"/>${P.rays(540, 700, '#ffcc80', .32)}${floor('#bcaaa4')}
<g class="pop">${star(220, 640, 1)}</g><g class="pop" style="animation-delay:.2s">${star(860, 600, 1.2)}</g><g class="pop" style="animation-delay:.4s">${star(540, 470, .8)}</g>
${at(540, 1460, .9, wc('point', { mouth: 'grin', brows: 'up', px: 0 }), '')}
${P.label(540, 200, 'সিনেমার তারকা', { fill: '#e65100', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'সব হারিয়েও যে আবার শুরু করে, সাফল্য তারই হয়। ফিল্ডসের গল্প এখানেই শেষ।', caption: 'ফিল্ডসের গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('f9', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#f9)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, wc('stand', { mouth: 'smile', brows: 'normal', px: 0 }), '')}
${P.label(540, 200, 'ফিল্ডসের গল্প শেষ', { fill: '#4e342e', rot: -2, delay: .2, fs: 64 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'সব হারিয়ে ফিরে আসা', series: 'সাফল্যের গল্প · পর্ব ১১', episode: 11, scientist: 'ডব্লিউ সি ফিল্ডস', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'শেয়ারবাজার ধসে সব হারালেন অভিনেতা ডব্লিউ সি ফিল্ডস, বয়সও ষাট পেরোনো। তবু লেগে থেকে সিনেমায় হলেন আরও বড় তারকা।' }, scenes);
console.log('ep35:', scenes.length, 'scenes');
