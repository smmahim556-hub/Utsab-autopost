// সাফল্যের গল্প · পর্ব ২৬: ফোর্ডের ঘোড়াবিহীন গাড়ির স্বপ্ন. From the owner's book list (Think and Grow Rich mentions Ford's
// "horseless carriage" being laughed at), retold in our own words with well-known facts: young Henry Ford, an engineer at a
// Detroit electric company, built his first car (the Quadricycle, 1896) in a backyard shed after work. People mocked the
// idea; when it was done the shed door was too narrow, so he knocked out part of the wall to drive it out.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const ford = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#5d4037', outfit: 'coat', cloth: '#37474f', legsColor: '#263238' });
const nb = i => person({ skin: ['#e8b98e', '#f6d2b0', '#c68642'][i % 3], hair: ['bald', 'short', 'short'][i % 3], hairColor: ['#9e9e9e', '#212121', '#3e2723'][i % 3], outfit: 'coat', cloth: ['#6d4c41', '#2e7d32', '#6a1b9a'][i % 3], legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const horse = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-150 -10 Q-210 30 -200 110" fill="none" stroke="#4e342e" stroke-width="18" stroke-linecap="round"/>${[-110, -60, 60, 110].map(x => `<rect x="${x - 12}" y="40" width="24" height="130" fill="#8d6e63" stroke="${O}" stroke-width="6"/>`).join('')}<ellipse cx="0" cy="0" rx="150" ry="70" fill="#8d6e63" stroke="${O}" stroke-width="7"/><path d="M100 -30 L150 -150 L200 -130 L160 -10Z" fill="#8d6e63" stroke="${O}" stroke-width="7" stroke-linejoin="round"/><path d="M150 -150 Q140 -100 110 -40" fill="none" stroke="#4e342e" stroke-width="16" stroke-linecap="round"/><g transform="rotate(25 190 -150)"><rect x="140" y="-175" width="130" height="60" rx="28" fill="#8d6e63" stroke="${O}" stroke-width="7"/><path d="M165 -175 L172 -205 L188 -175Z" fill="#8d6e63" stroke="${O}" stroke-width="5"/><circle cx="185" cy="-152" r="7" fill="${O}"/><circle cx="255" cy="-135" r="4" fill="${O}"/></g></g>`;
const cart = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><line x1="0" y1="10" x2="200" y2="10" stroke="#5d4037" stroke-width="12"/><rect x="-220" y="-60" width="230" height="110" rx="10" fill="#a1887f" stroke="${O}" stroke-width="7"/><circle cx="-105" cy="80" r="62" fill="#fff" stroke="${O}" stroke-width="9"/><circle cx="-105" cy="80" r="10" fill="${O}"/></g>`;
const car = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-170" y="-60" width="340" height="70" rx="12" fill="#c62828" stroke="${O}" stroke-width="7"/><rect x="-60" y="-140" width="20" height="90" fill="#424242" stroke="${O}" stroke-width="5"/><circle cx="-50" cy="-150" r="34" fill="none" stroke="${O}" stroke-width="8"/>${[-120, 120].map(x => `<g transform="translate(${x},40)"><circle r="70" fill="#fafafa" stroke="${O}" stroke-width="8"/><circle r="12" fill="${O}"/>${[0, 45, 90, 135].map(a => `<line x1="0" y1="-62" x2="0" y2="62" transform="rotate(${a})" stroke="${O}" stroke-width="4"/>`).join('')}</g>`).join('')}</g>`;
const shed = (x, y, broken = false) => `<g transform="translate(${x},${y})"><rect x="-300" y="-260" width="600" height="400" fill="#a1887f" stroke="${O}" stroke-width="8"/><path d="M-330 -260 L0 -400 L330 -260Z" fill="#6d4c41" stroke="${O}" stroke-width="8" stroke-linejoin="round"/>${broken ? `<path d="M-200 140 L-200 -120 L-150 -160 L-80 -110 L0 -170 L80 -120 L160 -150 L200 -110 L200 140Z" fill="#3e2723" stroke="${O}" stroke-width="7"/>` : `<rect x="-60" y="-80" width="120" height="220" fill="#5d4037" stroke="${O}" stroke-width="7"/>`}</g>`;

const scenes = [];
scenes.push({ narration: 'একশো বছরেরও বেশি আগের কথা। তখন রাস্তায় চলত শুধু ঘোড়ার গাড়ি।',
  svg: svg(``, `${bg('#fff3e0', '#d7ccc8')}<g class="pop">${cart(330, 900, 1)}${horse(640, 880, 1)}</g>
${P.label(540, 200, 'ঘোড়ার গাড়ির যুগ', { fill: '#5d4037', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'তরুণ হেনরি ফোর্ড স্বপ্ন দেখতেন এমন এক গাড়ির, যা চলবে ঘোড়া ছাড়াই, নিজের ইঞ্জিনে।',
  svg: svg(``, `${bg('#e3f2fd', '#a5d6a7')}<g transform="translate(540,560)"><g class="pop"><ellipse rx="300" ry="170" fill="#fff" stroke="${O}" stroke-width="8"/>${car(0, 20, .75)}</g></g>${at(540, 1460, .9, ford('think', { mouth: 'smile', brows: 'think', px: 0 }))}
${P.label(540, 200, 'ঘোড়া ছাড়া গাড়ি', { fill: '#1565c0', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'দিনে তিনি কাজ করতেন একটা বিদ্যুৎ কোম্পানিতে। আর রাতে বাড়ির পেছনের ছোট্ট ঘরে বানাতেন সেই গাড়ি।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#1f2a6b"/>${P.stars(25)}<rect x="-800" y="1330" width="2680" height="590" fill="#33691e" stroke="${O}" stroke-width="6"/>${shed(540, 960)}<rect x="440" y="880" width="200" height="140" fill="#ffd54f" stroke="${O}" stroke-width="6"/>
${P.label(540, 200, 'রাত জেগে কাজ', { fill: '#ffca28', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'প্রতিবেশীরা হাসত। বলত, ঘোড়া ছাড়া আবার গাড়ি চলে নাকি? পাগলামি!',
  svg: svg(``, `${bg('#ffebee', '#ef9a9a')}${[180, 900].map((x, i) => at(x, 1460, .7, nb(i)('point', { mouth: 'grin', brows: 'up', px: 0 }))).join('')}<g transform="translate(540,540)"><g class="pop"><rect x="-300" y="-90" width="600" height="180" rx="45" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 24, 'পাগলামি!', 80, '#c62828')}</g></g>${at(540, 1460, .85, ford('stand', { mouth: 'hmm', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'সবাই হাসত', { fill: '#c62828', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'ফোর্ড থামলেন না। অবশেষে ১৮৯৬ সালে তাঁর প্রথম গাড়ি তৈরি হলো।',
  svg: svg(``, `<defs>${P.grad('q5', '#fffde7', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q5)"/>${P.rays(540, 620, '#ffe082', .3)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffcc80" stroke="${O}" stroke-width="6"/><g class="pop">${car(540, 620, 1.2)}</g>${T(540, 380, '১৮৯৬', 90, '#e65100')}${at(540, 1460, .8, ford('hips', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'প্রথম গাড়ি', { fill: '#e65100', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'কিন্তু মজার কাণ্ড! গাড়িটা এত বড় হয়েছিল যে ঘরের দরজা দিয়ে বের হচ্ছিল না।',
  svg: svg(``, `${bg('#e8f5e9', '#a5d6a7')}${shed(540, 900)}<g transform="translate(860,420)"><g class="pop">${P.burst(0, 0, 80, '#ffca28')}${T(0, 30, '!', 100, '#4e342e')}</g></g>${at(200, 1460, .75, ford('think', { mouth: 'o', brows: 'up', px: 6 }))}
${P.label(540, 200, 'দরজা ছোট!', { fill: '#2e7d32', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'তাই তিনি দেয়াল ভেঙে বড় পথ বানালেন, আর গাড়ি চালিয়ে বেরিয়ে এলেন রাস্তায়।',
  svg: svg(``, `${bg('#e1f5fe', '#a5d6a7')}${shed(300, 900, true)}<g class="pop">${car(760, 1250, .9)}</g>${at(760, 1200, .45, ford('stand', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'দেয়াল ভেঙে বের', { fill: '#0277bd', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'সবাই যেটাকে পাগলামি বলেছিল, সেই স্বপ্নই একদিন বদলে দিল পৃথিবী। ফোর্ডের স্বপ্নের গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, ford('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'স্বপ্ন ছাড়বেন না', { fill: '#4e342e', rot: -2, delay: .2, fs: 72 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'ফোর্ডের ঘোড়াবিহীন গাড়ি', series: 'সাফল্যের গল্প · পর্ব ২৬', episode: 26, scientist: 'হেনরি ফোর্ড', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'সবাই হাসত, তবু রাত জেগে বাড়ির পেছনের ঘরে ঘোড়া ছাড়া চলা গাড়ি বানালেন হেনরি ফোর্ড। দরজা ছোট হওয়ায় দেয়াল ভেঙে বের করলেন সেই প্রথম গাড়ি।' }, scenes);
console.log('ep50:', scenes.length, 'scenes');
