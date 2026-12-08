// সাফল্যের গল্প · পর্ব ২০: ভয়ের শিরোনাম বন্ধ. From the owner's book list (Think and Grow Rich, "fear of ill health"), retold
// in our own words. Hill writes that during the flu epidemic of Wilson's time, New York's mayor asked newspaper men not to
// print scare headlines; the papers agreed, and (by Hill's account) within about a month the epidemic was checked. Told as
// Hill's account, not as proven history; his point: fear spreads through words and weakens people.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const mayor = person({ skin: '#f3c9a0', hair: 'bald', hairColor: '#9e9e9e', beard: 'short', beardColor: '#9e9e9e', outfit: 'coat', cloth: '#212121', legsColor: '#212121' });
const rep = i => person({ skin: ['#f6d2b0', '#e8b98e', '#f3c9a0'][i % 3], hair: 'short', hairColor: ['#3e2723', '#5d4037', '#212121'][i % 3], outfit: 'coat', cloth: ['#5d4037', '#37474f', '#4e342e', '#263238'][i % 4], legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const floor = c => `<rect x="-800" y="1330" width="2680" height="590" fill="${c}" stroke="${O}" stroke-width="6"/>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/>${floor(f)}`;
const paper = (x, y, s, head, c = '#c62828', rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-230" y="-170" width="460" height="340" fill="#fafafa" stroke="${O}" stroke-width="8"/><rect x="-200" y="-140" width="400" height="20" fill="#9e9e9e"/>${T(0, -40, head, 70, c)}${[30, 70, 110].map(y => `<line x1="-190" y1="${y}" x2="190" y2="${y}" stroke="#bdbdbd" stroke-width="12" stroke-linecap="round"/>`).join('')}</g>`;
const city = () => [-700, -450, -200, 60, 300, 560, 820, 1080, 1340, 1600].map((x, i) => `<rect x="${x}" y="${720 - (i % 3) * 90}" width="200" height="${620 + (i % 3) * 90}" fill="${['#78909c', '#607d8b', '#90a4ae'][i % 3]}" stroke="${O}" stroke-width="6"/>`).join('');

const scenes = [];
scenes.push({ narration: 'নেপোলিয়ন হিল একটা গল্প লিখেছেন, যেখানে ভয় নিজেই রোগের চেয়ে বড় শত্রু।',
  svg: svg(``, `${bg('#fff3e0', '#bcaaa4')}<g transform="translate(540,560)"><g class="pop">${P.burst(0, 0, 170, '#7e57c2')}${T(0, 24, 'ভয়', 90, '#fff')}</g></g>${at(540, 1460, .9, mayor('think', { mouth: 'hmm', brows: 'think', px: 0 }))}
${P.label(540, 200, 'ভয়ের শক্তি', { fill: '#5e35b1', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'আমেরিকায় তখন ফ্লু মহামারি চলছে। নিউইয়র্কের পত্রিকায় রোজ ভয়ের বড় বড় শিরোনাম।',
  svg: svg(``, `${bg('#eceff1', '#90a4ae')}${city()}<g class="pop">${paper(300, 620, .9, 'মহামারি!', '#c62828', -6)}</g><g class="pop" style="animation-delay:.25s">${paper(780, 760, .9, 'ভয়ংকর!', '#c62828', 5)}</g>
${P.label(540, 200, 'ভয়ের শিরোনাম', { fill: '#c62828', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'শহরের মেয়র দেখলেন, রোগের চেয়েও দ্রুত ছড়াচ্ছে মানুষের আতঙ্ক।',
  svg: svg(``, `${bg('#ffebee', '#ef9a9a')}${[160, 920].map((x, i) => at(x, 1460, .55, rep(i)('stand', { mouth: 'frown', brows: 'up', px: 0 }))).join('')}<g transform="translate(540,560)"><g class="pop">${P.burst(0, 0, 120, '#ffca28')}${T(0, 40, '!', 120, '#4e342e')}</g></g>${at(540, 1460, .9, mayor('hips', { mouth: 'frown', brows: 'angry', px: 0 }))}
${P.label(540, 200, 'আতঙ্ক ছড়াচ্ছে', { fill: '#c62828', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'তিনি পত্রিকার সাংবাদিকদের ডেকে বললেন, দয়া করে ভয় ছড়ানো শিরোনাম আর ছাপবেন না।',
  svg: svg(``, `${bg('#e3f2fd', '#90caf9')}${[150, 330, 750, 930].map((x, i) => `<g class="pop" style="animation-delay:${i * .1}s">${at(x, 1460, .55, rep(i)('stand', { mouth: 'o', brows: 'up', px: x < 540 ? 8 : -8 }))}</g>`).join('')}${at(540, 1460, .9, mayor('point', { mouth: 'shout', brows: 'up', px: 0 }))}
<g transform="translate(540,560)"><g class="pop"><rect x="-380" y="-100" width="760" height="200" rx="50" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, -10, 'ভয়ের শিরোনাম', 64, '#263238')}${T(0, 70, 'আর নয়', 70, '#c62828')}</g></g>
${P.label(540, 200, 'মেয়রের অনুরোধ', { fill: '#1565c0', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'পত্রিকাগুলো রাজি হলো। ভয়ের খবর ছাপা বন্ধ হলো।',
  svg: svg(``, `${bg('#e8f5e9', '#a5d6a7')}${city()}<g class="pop">${paper(540, 640, 1.1, 'শান্ত থাকুন', '#2e7d32')}</g>
${P.label(540, 200, 'ভয়ের খবর বন্ধ', { fill: '#2e7d32', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'হিলের লেখা অনুযায়ী, এক মাসের মধ্যেই মহামারি নিয়ন্ত্রণে চলে আসে।',
  svg: svg(``, `<defs>${P.grad('q6', '#e0f7fa', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q6)"/>${P.rays(540, 560, '#80deea', .3)}${floor('#80cbc4')}<g transform="translate(540,560)"><g class="pop"><circle r="170" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, -10, 'এক মাসে', 58, '#00695c')}${T(0, 70, 'নিয়ন্ত্রণে', 58, '#00695c')}</g></g>${at(540, 1460, .9, mayor('hips', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'থামল মহামারি', { fill: '#00695c', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'হিলের শিক্ষা হলো, ভয়ের কথা বারবার শুনলে মন দুর্বল হয়, শরীরও দুর্বল হয়।',
  svg: svg(``, `${bg('#ede7f6', '#b39ddb')}<g transform="translate(300,600)"><g class="pop"><rect x="-200" y="-110" width="400" height="220" rx="30" fill="#fff" stroke="${O}" stroke-width="7"/>${T(0, 20, 'ভয়ের কথা', 60, '#c62828')}</g></g>${T(540, 630, '→', 110, '#4527a0')}<g transform="translate(800,600)"><g class="pop" style="animation-delay:.3s"><rect x="-200" y="-110" width="400" height="220" rx="30" fill="#fff" stroke="${O}" stroke-width="7"/>${T(0, 20, 'দুর্বল মন', 60, '#4527a0')}</g></g>${at(540, 1460, .9, mayor('offer', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'হিলের শিক্ষা', { fill: '#4527a0', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'তাই ভয় নয়, ভরসার কথা বলুন আর শুনুন। ভয়ের শিরোনামের গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, mayor('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'ভয় নয়, ভরসা', { fill: '#4e342e', rot: -2, delay: .2, fs: 72 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'ভয়ের শিরোনাম বন্ধ', series: 'সাফল্যের গল্প · পর্ব ২০', episode: 20, scientist: 'নেপোলিয়ন হিল', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'ফ্লু মহামারির সময় নিউইয়র্কের মেয়র পত্রিকাগুলোকে ভয়ের শিরোনাম ছাপতে মানা করলেন। হিলের লেখা অনুযায়ী এক মাসেই মহামারি নিয়ন্ত্রণে আসে।' }, scenes);
console.log('ep44:', scenes.length, 'scenes');
