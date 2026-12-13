// সাফল্যের গল্প · পর্ব ৩১: অন্ধ কবি মিল্টন. Retold in our own words from well-known facts: the English poet John Milton,
// a lifelong reader and writer, went completely blind in his forties; after hard times he composed verses in his head at
// night and dictated them each morning to helpers. The result, the epic poem Paradise Lost (1667), became one of the
// greatest poems in the English language.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const mil = person({ skin: '#f3c9a0', hair: 'long', hairColor: '#5d4037', outfit: 'coat', cloth: '#212121', legsColor: '#212121' });
const old = person({ skin: '#f3c9a0', hair: 'long', hairColor: '#9e9e9e', outfit: 'coat', cloth: '#212121', legsColor: '#212121' });
const help = person({ skin: '#f6d2b0', hair: 'short', hairColor: '#6d4c41', outfit: 'tunic', cloth: '#1565c0', legsColor: '#37474f' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const book = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-110" y="-75" width="220" height="150" rx="10" fill="${c}" stroke="${O}" stroke-width="7"/><line x1="0" y1="-75" x2="0" y2="75" stroke="${O}" stroke-width="6"/>${[-40, -10, 20].map(yy => `<line x1="-85" y1="${yy}" x2="-20" y2="${yy}" stroke="#fff" stroke-width="5"/><line x1="20" y1="${yy}" x2="85" y2="${yy}" stroke="#fff" stroke-width="5"/>`).join('')}</g>`;
const candle = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-25" y="-120" width="50" height="120" fill="#fff8e1" stroke="${O}" stroke-width="6"/><path d="M0 -190 Q30 -150 0 -125 Q-30 -150 0 -190Z" fill="#ffb300" stroke="${O}" stroke-width="5"/></g>`;
const quill = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s}) rotate(-30)"><path d="M0 0 Q40 -120 10 -240 Q-30 -120 0 0Z" fill="#fff" stroke="${O}" stroke-width="6"/><line x1="0" y1="0" x2="5" y2="-200" stroke="${O}" stroke-width="4"/></g>`;
const page = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-160" width="240" height="320" fill="#fffdf5" stroke="${O}" stroke-width="6"/>${[-110, -70, -30, 10, 50, 90].map(yy => `<path d="M-95 ${yy} Q-40 ${yy - 8} 0 ${yy} Q50 ${yy + 8} 95 ${yy}" fill="none" stroke="#5d4037" stroke-width="5"/>`).join('')}</g>`;
const desk = (x, y) => `<g transform="translate(${x},${y})"><rect x="-200" y="-20" width="400" height="40" fill="#795548" stroke="${O}" stroke-width="7"/><rect x="-180" y="20" width="30" height="190" fill="#6d4c41" stroke="${O}" stroke-width="6"/><rect x="150" y="20" width="30" height="190" fill="#6d4c41" stroke="${O}" stroke-width="6"/></g>`;

const scenes = [];
scenes.push({ narration: 'ইংল্যান্ডের জন মিল্টন ছোটবেলা থেকেই বইয়ের পোকা। মোমবাতির আলোয় রাত জেগে পড়তেন।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#3e2723"/><rect x="-800" y="1330" width="2680" height="590" fill="#4e342e" stroke="${O}" stroke-width="6"/><circle cx="800" cy="700" r="260" fill="#ffe082" opacity=".25"/>${candle(800, 820, 1.1)}<g class="pop">${book(300, 620, .9, '#c62828')}</g>${at(500, 1460, .85, mil('hold', { mouth: 'smile', brows: 'normal', px: 4 }, `<g transform="translate(0,-400) scale(.55)">${book(0, 0, 1, '#1565c0')}</g>`))}
${P.label(540, 200, 'বইয়ের পোকা', { fill: '#ffca28', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'বড় হয়ে তিনি হলেন কবি আর লেখক। দেশের কাজেও লিখতেন দিনরাত।',
  svg: svg(``, `${bg('#fff8e1', '#d7ccc8')}<g class="pop">${page(300, 600, .9)}${page(560, 540, 1)}${page(820, 600, .9)}</g>${quill(900, 900, .8)}${at(540, 1460, .85, mil('point', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'কবি ও লেখক', { fill: '#6d4c41', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'কিন্তু চল্লিশের ঘরে পৌঁছে তাঁর চোখের আলো ধীরে ধীরে নিভে গেল। তিনি পুরোপুরি অন্ধ হয়ে গেলেন।',
  svg: svg(``, `${bg('#cfd8dc', '#90a4ae')}<rect x="-800" width="2680" height="1920" fill="#000" opacity=".45"/><g class="pop">${page(540, 600, 1)}<rect x="400" y="420" width="280" height="360" fill="#263238" opacity=".75"/></g>${at(540, 1460, .85, mil('stand', { mouth: 'frown', brows: 'up', px: 0 }))}
${P.label(540, 200, 'চোখে অন্ধকার', { fill: '#37474f', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'তারপর এল আরও কষ্ট। টাকা-পয়সা হারালেন, অনেক বন্ধুও পাশে রইল না।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#455a64"/><rect x="-800" y="1330" width="2680" height="590" fill="#37474f" stroke="${O}" stroke-width="6"/>${P.cloud(300, 500, .9)}${P.cloud(800, 420, .8)}${at(540, 1460, .85, old('stand', { mouth: 'frown', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'কঠিন সময়', { fill: '#78909c', rot: -2, delay: .2, fs: 88 })}`) });
scenes.push({ narration: 'তবু মিল্টন হাল ছাড়লেন না। রাতে শুয়ে শুয়ে মনে মনে কবিতার লাইন সাজাতেন, মুখস্থ রাখতেন।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#1a237e"/>${P.stars(28)}<rect x="-800" y="1330" width="2680" height="590" fill="#283593" stroke="${O}" stroke-width="6"/><g transform="translate(540,600)"><g class="pop"><ellipse rx="320" ry="190" fill="#fff" stroke="${O}" stroke-width="8"/>${page(0, 0, .8)}</g></g>${at(540, 1460, .85, old('think', { mouth: 'smile', brows: 'think', px: 0 }))}
${P.label(540, 200, 'মনে মনে কবিতা', { fill: '#ffca28', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'সকালে সাহায্যকারী এলে মুখে মুখে বলে যেতেন, আর সে লিখে নিত। এভাবে দিনের পর দিন।',
  svg: svg(``, `${bg('#efebe9', '#bcaaa4')}${at(280, 1460, .8, old('offer', { mouth: 'o', brows: 'normal', px: 6 }))}${at(800, 1460, .7, help('hold', { mouth: 'hmm', brows: 'think', px: -6 }))}${desk(800, 1250)}<g class="pop">${page(760, 1195, .3)}${quill(860, 1225, .35)}</g><g transform="translate(540,560)"><g class="pop"><rect x="-300" y="-90" width="600" height="180" rx="45" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 24, 'লিখে নাও...', 72, '#4e342e')}</g></g>
${P.label(540, 200, 'মুখে বলা কবিতা', { fill: '#4e342e', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: '১৬৬৭ সালে প্রকাশ পেল তাঁর মহাকাব্য প্যারাডাইস লস্ট। আজও এটি ইংরেজি ভাষার সেরা কবিতাগুলোর একটি।',
  svg: svg(``, `<defs>${P.grad('q7', '#fffde7', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q7)"/>${P.rays(540, 640, '#ffe082', .3)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffe082" stroke="${O}" stroke-width="6"/>${T(540, 400, '১৬৬৭', 100, '#e65100')}<g class="pop">${book(540, 640, 1.5, '#2e7d32')}</g>${at(540, 1460, .7, old('hips', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'প্যারাডাইস লস্ট', { fill: '#2e7d32', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'চোখ হারিয়েও মিল্টন দেখিয়ে দিলেন, মনের আলো জ্বললে কোনো অন্ধকার থামাতে পারে না। গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, old('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'মনের আলো জ্বালান', { fill: '#4e342e', rot: -2, delay: .2, fs: 70 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'অন্ধ কবি মিল্টন', series: 'সাফল্যের গল্প · পর্ব ৩১', episode: 31, scientist: 'জন মিল্টন', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'চল্লিশের ঘরে পুরোপুরি অন্ধ হয়ে গেলেন কবি জন মিল্টন। তবু রাতে মনে মনে কবিতা সাজিয়ে সকালে মুখে বলে লেখালেন মহাকাব্য প্যারাডাইস লস্ট।' }, scenes);
console.log('ep55:', scenes.length, 'scenes');
