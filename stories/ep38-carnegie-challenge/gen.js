// সাফল্যের গল্প · পর্ব ১৪: কার্নেগির চ্যালেঞ্জ. From 'Think and Grow Rich' (owner's book), retold in our own words.
// As the book tells it: young reporter Napoleon Hill met Andrew Carnegie; Carnegie described a success formula and asked if
// Hill would spend about twenty years, without pay from him, studying successful people and putting it into a philosophy.
// Carnegie secretly timed him with a watch and would have withdrawn the offer after sixty seconds; Hill said yes in 29 seconds.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const hill = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#4e342e', outfit: 'coat', cloth: '#455a64', legsColor: '#263238' });
const carn = person({ skin: '#f6d2b0', hair: 'bald', hairColor: '#eeeeee', beard: 'short', beardColor: '#eeeeee', outfit: 'coat', cloth: '#212121', legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const floor = (c = '#8d6e63') => `<rect x="-800" y="1330" width="2680" height="590" fill="${c}" stroke="${O}" stroke-width="6"/>`;
const office = `<rect x="-800" width="2680" height="1920" fill="#d7ccc8"/>${[-500, 1260].map(x => `<rect x="${x}" y="250" width="320" height="520" fill="#bbdefb" stroke="${O}" stroke-width="7"/>`).join('')}${floor('#6d4c41')}`;
const watch = (x, y, s, t) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-22" y="-205" width="44" height="40" fill="#ffb300" stroke="${O}" stroke-width="6"/><circle r="170" fill="#ffd54f" stroke="${O}" stroke-width="8"/><circle r="140" fill="#fff" stroke="${O}" stroke-width="5"/><path d="M0 0 L0 -110" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="M0 0 L80 40" stroke="#c62828" stroke-width="8" stroke-linecap="round"/>${t ? T(0, 80, t, 60, '#c62828') : ''}</g>`;
const book = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-110" width="300" height="220" rx="10" fill="#1565c0" stroke="${O}" stroke-width="7"/><path d="M0 -110 L0 110" stroke="${O}" stroke-width="6"/>${T(-75, 20, 'সাফল্যের', 34, '#fff')}${T(75, 20, 'সূত্র', 40, '#fff')}</g>`;
const crowd = (y) => Array.from({ length: 7 }, (_, i) => `<g class="pop" style="animation-delay:${i * .12}s">${at(-60 + i * 200, y, .35, person({ skin: ['#f3c9a0', '#e0ac69', '#f6d2b0'][i % 3], hair: i % 2 ? 'short' : 'bald', hairColor: '#5d4037', outfit: 'coat', cloth: ['#37474f', '#5d4037', '#1b5e20', '#4a148c'][i % 4], legsColor: '#212121' })('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}</g>`).join('');

const scenes = [];
scenes.push({ narration: 'নেপোলিয়ন হিল তখন এক তরুণ সাংবাদিক। একদিন সাক্ষাৎকার নিতে গেলেন বিশ্বের অন্যতম ধনী মানুষ অ্যান্ড্রু কার্নেগির কাছে।',
  svg: svg(``, `${office}${at(330, 1460, .85, hill('offer', { mouth: 'smile', brows: 'up', px: 6 }))}${at(770, 1460, .9, carn('stand', { mouth: 'smile', brows: 'normal', px: -6 }))}
${P.label(540, 200, 'হিল ও কার্নেগি', { fill: '#4e342e', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'কার্নেগি বললেন, সাফল্যের একটা সূত্র আছে। কিন্তু সেটা কেউ গুছিয়ে লিখে রাখেনি।',
  svg: svg(``, `${office}<g class="pop">${book(540, 560, 1.3)}</g>${at(330, 1460, .85, hill('think', { mouth: 'hmm', brows: 'think', px: 6 }))}${at(770, 1460, .9, carn('point', { mouth: 'smile', brows: 'up', px: -6 }))}
${P.label(540, 200, 'সাফল্যের সূত্র', { fill: '#1565c0', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'তারপর দিলেন এক কঠিন চ্যালেঞ্জ। সফল মানুষদের নিয়ে প্রায় বিশ বছর গবেষণা করতে হবে, আর তার জন্য কার্নেগি কোনো বেতন দেবেন না।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#fff3e0"/>${floor('#a1887f')}<g transform="translate(540,560)"><circle r="190" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 10, '২০', 150, '#e65100')}${T(0, 100, 'বছর', 60, '#4e342e')}</g>${at(540, 1460, .9, carn('point', { mouth: 'o', brows: 'up', px: 0 }))}
${P.label(540, 200, 'বিনা বেতনে ২০ বছর', { fill: '#c62828', rot: -2, delay: .2, fs: 66 })}`) });
scenes.push({ narration: 'হিল জানতেন না, কার্নেগি টেবিলের নিচে ঘড়ি ধরে রেখেছেন। ষাট সেকেন্ডে উত্তর না পেলে প্রস্তাব ফিরিয়ে নেবেন।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#263238"/>${floor('#4e342e')}${watch(540, 520, 1.1, '৬০')}${at(540, 1460, .9, carn('think', { mouth: 'smile', brows: 'think', px: 0 }))}
${P.label(540, 200, 'গোপন ঘড়ি', { fill: '#455a64', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'হিল একটু ভাবলেন। কাজটা কঠিন, সময় অনেক লম্বা। কিন্তু স্বপ্নটাও অনেক বড়।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#e3f2fd"/>${floor('#90a4ae')}<g transform="translate(540,560)"><g class="pop">${P.burst(0, 0, 150, '#ffca28')}${T(0, 30, '?', 120, '#4e342e')}</g></g>${at(540, 1460, .9, hill('think', { mouth: 'hmm', brows: 'think', px: 0 }))}
${P.label(540, 200, 'ভাবনার সময়', { fill: '#1565c0', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'তারপর দৃঢ় গলায় বললেন, হ্যাঁ, আমি রাজি। সময় লেগেছিল মাত্র উনত্রিশ সেকেন্ড।',
  svg: svg(``, `${office}${watch(540, 560, .9, '২৯')}${at(330, 1460, .85, hill('point', { mouth: 'shout', brows: 'angry', px: 6 }))}${at(770, 1460, .9, carn('stand', { mouth: 'grin', brows: 'up', px: -6 }))}
${P.label(540, 200, '২৯ সেকেন্ডে হ্যাঁ', { fill: '#2e7d32', rot: -2, delay: .2, fs: 72 })}`) });
scenes.push({ narration: 'পরের বছরগুলোতে হিল কথা বললেন শত শত সফল মানুষের সঙ্গে, আর খুঁজে বের করলেন তাঁদের মিলগুলো।',
  svg: svg(``, `<defs>${P.grad('k7', '#fff8e1', '#ffecb3')}</defs><rect x="-800" width="2680" height="1920" fill="url(#k7)"/>${floor('#a1887f')}${crowd(680)}${at(540, 1460, .85, hill('offer', { mouth: 'smile', brows: 'up', px: 0 }))}
${P.label(540, 200, 'শত শত সফল মানুষ', { fill: '#e65100', rot: -2, delay: .2, fs: 66 })}`) });
scenes.push({ narration: 'সেই গবেষণা থেকেই জন্ম নিল বিখ্যাত বই, থিংক অ্যান্ড গ্রো রিচ। দ্রুত সিদ্ধান্তই বদলে দিল তাঁর জীবন।',
  svg: svg(``, `<defs>${P.grad('k8', '#fff3e0', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#k8)"/>${P.rays(540, 560, '#ffcc80', .32)}${floor('#bcaaa4')}<g class="pop">${book(540, 500, 1.4)}</g>${at(540, 1460, .9, hill('point', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'বিখ্যাত বইয়ের জন্ম', { fill: '#e65100', rot: -2, delay: .2, fs: 68 })}`) });
scenes.push({ narration: 'সুযোগ এলে দ্বিধা নয়, সিদ্ধান্ত নিন। কার্নেগির চ্যালেঞ্জের গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('k9', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#k9)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, hill('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'হিলের গল্প শেষ', { fill: '#4e342e', rot: -2, delay: .2, fs: 68 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'কার্নেগির চ্যালেঞ্জ', series: 'সাফল্যের গল্প · পর্ব ১৪', episode: 14, scientist: 'নেপোলিয়ন হিল', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'অ্যান্ড্রু কার্নেগি তরুণ সাংবাদিক নেপোলিয়ন হিলকে দিলেন বিনা বেতনে ২০ বছর গবেষণার চ্যালেঞ্জ। হিল রাজি হলেন মাত্র ২৯ সেকেন্ডে।' }, scenes);
console.log('ep38:', scenes.length, 'scenes');
