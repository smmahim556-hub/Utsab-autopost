// সাফল্যের গল্প · পর্ব ২৫: মাত্র তিন মাস স্কুলে পড়া এডিসন. From the owner's book list (Think and Grow Rich, "Specialized
// Knowledge"), retold in our own words. Hill notes Edison had only about three months of schooling, yet was not uneducated:
// he kept learning all his life and knew where to find what he needed (books, experiments, skilled helpers). Widely told
// detail used lightly: his mother taught him at home after he left school.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const kid = person({ skin: '#f6d2b0', hair: 'short', hairColor: '#5d4037', outfit: 'tunic', cloth: '#1565c0', legsColor: '#263238' });
const mom = person({ skin: '#f3c9a0', hair: 'long', hairColor: '#4e342e', outfit: 'robe', cloth: '#ad1457', legsColor: '#4a148c' });
const edison = person({ skin: '#f6d2b0', hair: 'short', hairColor: '#eeeeee', outfit: 'coat', cloth: '#212121', legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const board = (x, y, t) => `<g transform="translate(${x},${y})"><rect x="-300" y="-160" width="600" height="320" rx="14" fill="#2e7d32" stroke="#6d4c41" stroke-width="18"/>${T(0, 20, t, 70, '#fff')}</g>`;
const books = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})">${['#c62828', '#1565c0', '#f9a825', '#2e7d32'].map((c, i) => `<rect x="-150" y="${-i * 50}" width="300" height="48" rx="8" fill="${c}" stroke="${O}" stroke-width="6"/>`).join('')}</g>`;
const bulb = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="150" fill="#fff59d" opacity=".55"/><path d="M-50 60 Q-110 0 -110 -60 A110 110 0 1 1 110 -60 Q110 0 50 60Z" fill="#fff9c4" stroke="${O}" stroke-width="6"/><rect x="-50" y="60" width="100" height="50" fill="#90a4ae" stroke="${O}" stroke-width="5"/><path d="M-20 -30 Q0 -70 20 -30" fill="none" stroke="#ff7043" stroke-width="6"/></g>`;

const scenes = [];
scenes.push({ narration: 'ছোট্ট টমাস এডিসন স্কুলে গিয়েছিলেন মাত্র তিন মাসের মতো।',
  svg: svg(``, `${bg('#fff8e1', '#bcaaa4')}${board(540, 560, '৩ মাস')}${at(540, 1460, .75, kid('stand', { mouth: 'smile', brows: 'up', px: 0 }))}
${P.label(540, 200, 'মাত্র তিন মাস', { fill: '#e65100', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'ক্লাসে তিনি শুধু প্রশ্ন করতেন। শিক্ষক ভাবতেন, ছেলেটার পড়ায় মন নেই।',
  svg: svg(``, `${bg('#eceff1', '#90a4ae')}${board(540, 560, 'কেন? কীভাবে?')}<g transform="translate(860,380)"><g class="pop">${P.burst(0, 0, 70, '#ffca28')}${T(0, 26, '?', 80, '#4e342e')}</g></g>${at(540, 1460, .75, kid('point', { mouth: 'o', brows: 'up', px: 0 }))}
${P.label(540, 200, 'শুধু প্রশ্ন', { fill: '#455a64', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'তাই স্কুল ছেড়ে মায়ের কাছে বাড়িতেই শুরু হলো তাঁর পড়াশোনা।',
  svg: svg(``, `${bg('#fce4ec', '#f8bbd0')}${books(540, 680, 1)}${at(320, 1460, .9, mom('offer', { mouth: 'smile', brows: 'normal', px: 8 }))}${at(780, 1460, .75, kid('stand', { mouth: 'grin', brows: 'up', px: -8 }))}
${P.label(540, 200, 'মায়ের কাছে পড়া', { fill: '#ad1457', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'তিনি নিজে নিজে বই পড়তেন, বাড়ির ঘরে বানিয়ে ফেললেন ছোট্ট পরীক্ষাগার।',
  svg: svg(``, `${bg('#e8f5e9', '#a5d6a7')}<rect x="-800" y="1150" width="2680" height="40" fill="#8d6e63" stroke="${O}" stroke-width="6"/>${[220, 860].map(x => `<g transform="translate(${x},1060)"><path d="M-30 -90 L30 -90 L30 -30 L70 80 L-70 80 L-30 -30Z" fill="#b3e5fc" stroke="${O}" stroke-width="6"/></g>`).join('')}${books(540, 640, .8)}${at(540, 1460, .75, kid('point', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'ঘরেই পরীক্ষাগার', { fill: '#2e7d32', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'বড় হয়ে তিনি হলেন পৃথিবীর অন্যতম বড় উদ্ভাবক। এক হাজারের বেশি আবিষ্কারের পেটেন্ট তাঁর নামে।',
  svg: svg(``, `<defs>${P.grad('q5', '#fffde7', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q5)"/>${P.rays(540, 520, '#ffe082', .32)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffcc80" stroke="${O}" stroke-width="6"/>${bulb(300, 520, .7)}<g transform="translate(760,520)"><g class="pop"><circle r="150" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 0, '১০০০+', 72, '#e65100')}${T(0, 66, 'আবিষ্কার', 48, '#4e342e')}</g></g>${at(540, 1460, .9, edison('hips', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'বড় উদ্ভাবক', { fill: '#e65100', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'হিল বলেন, এডিসন কম পড়াশোনা জানা মানুষ ছিলেন না। শিক্ষিত মানে শুধু ডিগ্রি নয়।',
  svg: svg(``, `${bg('#ede7f6', '#b39ddb')}<g transform="translate(540,560)"><g class="pop"><rect x="-320" y="-130" width="640" height="260" rx="30" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, -20, 'শিক্ষিত মানে', 60, '#455a64')}${T(0, 70, 'শুধু ডিগ্রি নয়', 64, '#4527a0')}</g></g>${at(540, 1460, .9, edison('offer', { mouth: 'smile', brows: 'up', px: 0 }))}
${P.label(540, 200, 'হিলের কথা', { fill: '#4527a0', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'যা দরকার, তা কোথায় পাওয়া যায় জানা, আর সারাজীবন শিখতে থাকা, এটাই আসল শিক্ষা।',
  svg: svg(``, `${bg('#e0f7fa', '#80cbc4')}<g transform="translate(540,560)"><g class="pop">${P.burst(0, 0, 170, '#26a69a')}${T(0, -6, 'সারাজীবন', 52, '#fff')}${T(0, 60, 'শেখা', 62, '#fff')}</g></g>${at(540, 1460, .9, edison('point', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'আসল শিক্ষা', { fill: '#00695c', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'ডিগ্রি কম হোক, শেখা যেন থেমে না থাকে। তিন মাস স্কুলে পড়া এডিসনের গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, edison('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'শেখা থামবে না', { fill: '#4e342e', rot: -2, delay: .2, fs: 72 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'তিন মাস স্কুলে পড়া এডিসন', series: 'সাফল্যের গল্প · পর্ব ২৫', episode: 25, scientist: 'টমাস এডিসন', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'স্কুলে মাত্র তিন মাস পড়েছিলেন টমাস এডিসন, তবু হয়েছিলেন পৃথিবীর অন্যতম বড় উদ্ভাবক। হিলের মতে আসল শিক্ষা হলো সারাজীবন শেখা।' }, scenes);
console.log('ep49:', scenes.length, 'scenes');
