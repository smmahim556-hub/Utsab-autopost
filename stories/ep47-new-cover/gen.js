// সাফল্যের গল্প · পর্ব ২৩: নতুন মলাটে বেস্টসেলার. From the owner's book list (Think and Grow Rich, "Imagination"), retold in
// our own words. Hill tells of a publisher with a book that would not sell; he changed only its title and cover, not a word
// inside, and sales jumped past a million copies. Hill's point: an idea's presentation matters; imagination adds value.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const pub = person({ skin: '#f6d2b0', hair: 'short', hairColor: '#3e2723', outfit: 'coat', cloth: '#00695c', legsColor: '#263238' });
const buyer = i => person({ skin: ['#e8b98e', '#f3c9a0', '#c68642', '#f6d2b0'][i % 4], hair: ['short', 'bald', 'short', 'short'][i % 4], hairColor: ['#212121', '#9e9e9e', '#3e2723', '#5d4037'][i % 4], outfit: 'coat', cloth: ['#6d4c41', '#1565c0', '#6a1b9a', '#c62828'][i % 4], legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const book = (x, y, s, fill, title, tc = '#fff', star = false) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-200" width="300" height="400" rx="12" fill="${fill}" stroke="${O}" stroke-width="8"/><rect x="-150" y="-200" width="30" height="400" fill="rgba(0,0,0,.18)"/>${T(15, -20, title, 64, tc)}${star ? `<g transform="translate(15,100)">${P.burst(0, 0, 60, '#ffca28')}</g>` : `<line x1="-80" y1="80" x2="110" y2="80" stroke="${tc}" stroke-width="10" opacity=".5"/>`}</g>`;
const shelf = (y, n, fill, title) => `<rect x="-800" y="${y + 110}" width="2680" height="26" fill="#8d6e63" stroke="${O}" stroke-width="6"/>${Array.from({ length: n }, (_, i) => book(140 + i * 200, y, .45, fill, title)).join('')}`;

const scenes = [];
scenes.push({ narration: 'নেপোলিয়ন হিল এক প্রকাশকের গল্প বলেছেন। তাঁর একটা বই দোকানে পড়ে থাকত, কেউ কিনত না।',
  svg: svg(``, `${bg('#efebe9', '#bcaaa4')}${shelf(640, 5, '#9e9e9e', 'বই')}${at(540, 1460, .9, pub('hips', { mouth: 'frown', brows: 'think', px: 0 }))}
${P.label(540, 200, 'বিক্রি নেই', { fill: '#5d4037', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'ধুলো জমছিল বইয়ের ওপর। প্রকাশক ভাবলেন, সমস্যাটা কোথায়?',
  svg: svg(``, `${bg('#eceff1', '#90a4ae')}<g class="pop">${book(540, 520, .85, '#9e9e9e', 'বই')}</g><g transform="translate(820,400)"><g class="pop" style="animation-delay:.3s">${P.burst(0, 0, 80, '#ffca28')}${T(0, 30, '?', 90, '#4e342e')}</g></g>${at(540, 1460, .9, pub('think', { mouth: 'hmm', brows: 'think', px: 0 }))}
${P.label(540, 200, 'সমস্যা কোথায়?', { fill: '#455a64', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'তিনি খেয়াল করলেন, মানুষ অনেক সময় নাম আর মলাট দেখেই বই কেনে।',
  svg: svg(``, `${bg('#fff8e1', '#ffcc80')}<g class="pop">${book(320, 600, .8, '#9e9e9e', 'বই')}</g><g class="pop" style="animation-delay:.2s">${book(760, 600, .8, '#e53935', 'নাম!', '#fff', true)}</g>${at(540, 1460, .9, pub('point', { mouth: 'o', brows: 'up', px: 0 }))}
${P.label(540, 200, 'নাম আর মলাট', { fill: '#e65100', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'তাই তিনি বইটার শুধু নাম আর মলাট বদলে দিলেন। ভেতরের একটা শব্দও বদলালেন না।',
  svg: svg(``, `${bg('#ede7f6', '#b39ddb')}<g class="pop">${book(300, 620, .75, '#9e9e9e', 'বই')}</g>${T(540, 650, '→', 120, '#4527a0')}<g class="pop" style="animation-delay:.3s">${book(780, 620, .75, '#7e57c2', 'নতুন!', '#ffd54f', true)}</g>${at(540, 1460, .9, pub('offer', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'শুধু মলাট বদল', { fill: '#4527a0', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'নতুন মলাটে বই আবার দোকানে উঠল। এবার মানুষ ভিড় করে কিনতে লাগল।',
  svg: svg(``, `${bg('#e8f5e9', '#a5d6a7')}${shelf(520, 5, '#7e57c2', 'নতুন!')}${[160, 380, 700, 920].map((x, i) => `<g class="pop" style="animation-delay:${i * .12}s">${at(x, 1460, .62, buyer(i)('point', { mouth: 'grin', brows: 'up', px: 0 }))}</g>`).join('')}
${P.label(540, 200, 'ভিড় লেগে গেল', { fill: '#2e7d32', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'হিলের লেখা অনুযায়ী, সেই বই দশ লাখেরও বেশি কপি বিক্রি হলো।',
  svg: svg(``, `<defs>${P.grad('q6', '#fff3e0', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q6)"/>${P.rays(540, 560, '#ffcc80', .32)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffcc80" stroke="${O}" stroke-width="6"/><g transform="translate(540,560)"><g class="pop"><circle r="180" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, -10, '১০ লাখ+', 76, '#e65100')}${T(0, 70, 'কপি', 60, '#4e342e')}</g></g>${at(540, 1460, .9, pub('hips', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'বেস্টসেলার!', { fill: '#e65100', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'হিল বলেন, একই জিনিস, শুধু কল্পনা দিয়ে নতুন করে সাজালে তার দাম বহুগুণ বেড়ে যায়।',
  svg: svg(``, `${bg('#e0f7fa', '#80cbc4')}<g transform="translate(540,580)"><g class="pop">${P.burst(0, 0, 170, '#26a69a')}${T(0, 24, 'কল্পনা', 70, '#fff')}</g></g>${at(540, 1460, .9, pub('point', { mouth: 'smile', brows: 'up', px: 0 }))}
${P.label(540, 200, 'কল্পনার মূল্য', { fill: '#00695c', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'আপনার ভালো কাজটাও সুন্দর করে মানুষের সামনে তুলে ধরুন। নতুন মলাটের গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, pub('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'নতুন মলাটের গল্প শেষ', { fill: '#4e342e', rot: -2, delay: .2, fs: 60 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'নতুন মলাটে বেস্টসেলার', series: 'সাফল্যের গল্প · পর্ব ২৩', episode: 23, scientist: 'নেপোলিয়ন হিল', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'যে বই কেউ কিনত না, প্রকাশক শুধু তার নাম আর মলাট বদলে দিলেন। হিলের লেখা অনুযায়ী সেই বই বিক্রি হলো দশ লাখেরও বেশি কপি।' }, scenes);
console.log('ep47:', scenes.length, 'scenes');
