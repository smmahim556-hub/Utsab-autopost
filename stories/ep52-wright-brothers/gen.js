// সাফল্যের গল্প · পর্ব ২৮: রাইট ভাইদের উড়ার স্বপ্ন. Retold in our own words from well-known facts: as boys Wilbur and
// Orville Wright got a rubber-band toy helicopter from their father; later they ran a bicycle shop in Dayton, watched birds,
// built gliders that kept failing while people said men would never fly. On 17 December 1903 at Kitty Hawk, Orville flew
// their powered Flyer for 12 seconds while Wilbur ran alongside.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const wil = person({ skin: '#f3c9a0', hair: 'bald', hairColor: '#6d4c41', outfit: 'coat', cloth: '#455a64', legsColor: '#263238' });
const orv = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#5d4037', beard: '', outfit: 'coat', cloth: '#5d4037', legsColor: '#263238' });
const boyW = person({ skin: '#f6d2b0', hair: 'short', hairColor: '#6d4c41', outfit: 'tunic', cloth: '#1565c0', legsColor: '#37474f' });
const boyO = person({ skin: '#f6d2b0', hair: 'short', hairColor: '#8d6e63', outfit: 'tunic', cloth: '#c62828', legsColor: '#37474f' });
const nb = i => person({ skin: ['#e8b98e', '#f6d2b0'][i % 2], hair: ['bald', 'short'][i % 2], hairColor: ['#9e9e9e', '#212121'][i % 2], outfit: 'coat', cloth: ['#6d4c41', '#2e7d32'][i % 2], legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const toy = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-8" y="-90" width="16" height="180" fill="#8d6e63" stroke="${O}" stroke-width="5"/>${[-90, 90].map(yy => `<ellipse cx="0" cy="${yy}" rx="110" ry="22" fill="#ffca28" stroke="${O}" stroke-width="6"/>`).join('')}<path d="M-6 -80 Q-30 0 -6 80" fill="none" stroke="#c62828" stroke-width="5"/></g>`;
const bike = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})">${[-120, 120].map(xx => `<circle cx="${xx}" cy="0" r="85" fill="none" stroke="${O}" stroke-width="10"/>`).join('')}<path d="M-120 0 L-30 -110 L80 -110 L120 0 M-30 -110 L10 0 L80 -110 M-120 0 L10 0 M80 -110 L70 -150 L110 -160" fill="none" stroke="#c62828" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><rect x="-60" y="-135" width="70" height="20" rx="8" fill="${O}"/></g>`;
const bird = (x, y, s) => `<path d="M${x - 40 * s} ${y} Q${x - 20 * s} ${y - 25 * s} ${x} ${y} Q${x + 20 * s} ${y - 25 * s} ${x + 40 * s} ${y}" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`;
const plane = (x, y, s, broken = false) => `<g transform="translate(${x},${y}) scale(${s})${broken ? ' rotate(18)' : ''}">${[-70, 40].map(yy => `<rect x="-300" y="${yy}" width="600" height="30" rx="10" fill="#fff8e1" stroke="${O}" stroke-width="6"/>`).join('')}${[-240, -120, 120, 240].map(xx => `<line x1="${xx}" y1="-40" x2="${xx}" y2="40" stroke="${O}" stroke-width="6"/>`).join('')}<rect x="-420" y="-20" width="90" height="50" fill="#fff8e1" stroke="${O}" stroke-width="5"/><line x1="-330" y1="0" x2="-300" y2="0" stroke="${O}" stroke-width="6"/>${broken ? `<path d="M120 -70 L170 -110 M200 40 L250 80" stroke="${O}" stroke-width="8"/>` : `<rect x="300" y="-30" width="20" height="70" fill="#8d6e63" stroke="${O}" stroke-width="4"/>`}</g>`;
const dunes = `<path d="M-800 1330 Q-400 1230 0 1320 Q400 1220 800 1320 Q1300 1230 1880 1320 L1880 1920 L-800 1920Z" fill="#ffe0b2" stroke="${O}" stroke-width="6"/>`;

const scenes = [];
scenes.push({ narration: 'ছোটবেলায় বাবা দুই ভাই উইলবার আর অরভিলকে এনে দিলেন একটা খেলনা। রাবার ব্যান্ডে পাক দিলেই সেটা উড়ে যায়।',
  svg: svg(``, `${bg('#e1f5fe', '#a5d6a7')}<g class="pop">${toy(540, 560, 1.1)}</g>${at(330, 1460, .7, boyW('point', { mouth: 'grin', brows: 'up', px: 4 }))}${at(760, 1460, .65, boyO('cheer', { mouth: 'o', brows: 'up', px: -4 }))}
${P.label(540, 200, 'উড়ন্ত খেলনা', { fill: '#0277bd', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'বড় হয়ে দুই ভাই খুললেন সাইকেলের দোকান। কিন্তু মনে তখনও আকাশে ওড়ার স্বপ্ন।',
  svg: svg(``, `${bg('#fff3e0', '#d7ccc8')}<g class="pop">${bike(540, 1240, 1)}</g>${at(220, 1460, .75, wil('hips', { mouth: 'smile', brows: 'normal', px: 0 }))}${at(880, 1460, .72, orv('think', { mouth: 'smile', brows: 'think', px: 0 }))}<g transform="translate(540,560)"><g class="pop"><ellipse rx="260" ry="150" fill="#fff" stroke="${O}" stroke-width="8"/>${bird(-80, 10, 2)}${bird(80, -20, 1.6)}</g></g>
${P.label(540, 200, 'সাইকেলের দোকান', { fill: '#e65100', rot: -2, delay: .2, fs: 76 })}`) });
scenes.push({ narration: 'তাঁরা ঘণ্টার পর ঘণ্টা পাখির ওড়া দেখতেন। পাখি কীভাবে ডানা বাঁকিয়ে দিক বদলায়, তা খাতায় লিখে রাখতেন।',
  svg: svg(``, `${bg('#e3f2fd', '#a5d6a7')}<g class="pop">${bird(300, 520, 2)}${bird(560, 440, 2.4)}${bird(800, 580, 1.8)}${bird(420, 680, 1.4)}</g>${at(540, 1460, .9, wil('hold', { mouth: 'hmm', brows: 'think', px: 0 }, `<rect x="-70" y="-450" width="140" height="100" fill="#fff" stroke="${O}" stroke-width="6"/>`))}
${P.label(540, 200, 'পাখি দেখে শেখা', { fill: '#1565c0', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'একের পর এক গ্লাইডার বানালেন। কিন্তু বারবার সেগুলো ভেঙে পড়ল।',
  svg: svg(``, `${bg('#fbe9e7', '#ffe0b2')}${dunes}<g class="pop">${plane(540, 1200, .9, true)}</g><g transform="translate(860,600)"><g class="pop">${P.burst(0, 0, 90, '#ff7043')}${T(0, 30, '!', 100, '#fff')}</g></g>${at(220, 1500, .7, orv('think', { mouth: 'frown', brows: 'up', px: 6 }))}
${P.label(540, 200, 'বারবার ব্যর্থ', { fill: '#d84315', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'লোকে হাসত। বলত, মানুষ যদি উড়তে পারত, তাহলে ঈশ্বর তাকে ডানা দিতেন!',
  svg: svg(``, `${bg('#ffebee', '#ef9a9a')}${[190, 890].map((x, i) => at(x, 1460, .72, nb(i)('point', { mouth: 'grin', brows: 'up', px: 0 }))).join('')}<g transform="translate(540,540)"><g class="pop"><rect x="-300" y="-90" width="600" height="180" rx="45" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 26, 'অসম্ভব!', 84, '#c62828')}</g></g>${at(540, 1460, .85, wil('stand', { mouth: 'hmm', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'সবাই হাসত', { fill: '#c62828', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'তবু তাঁরা থামলেন না। ইঞ্জিন আর প্রপেলার নিজেরাই বানালেন। তৈরি হলো ফ্লায়ার।',
  svg: svg(``, `${bg('#eceff1', '#bcaaa4')}<g class="pop">${plane(560, 900, 1)}</g>${at(200, 1500, .6, wil('hold', { mouth: 'smile', brows: 'normal', px: 4 }))}${at(880, 1500, .6, orv('point', { mouth: 'grin', brows: 'up', px: -4 }))}<g transform="translate(540,600)"><g class="pop">${P.burst(0, 0, 110, '#ffca28')}${T(0, 25, 'নতুন', 66, '#4e342e')}</g></g>
${P.label(540, 200, 'ফ্লায়ার তৈরি', { fill: '#37474f', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: '১৯০৩ সালের ১৭ ডিসেম্বর। কিটি হক নামের বালুময় জায়গায় ফ্লায়ার নিয়ে উড়লেন অরভিল। পাশে দৌড়াচ্ছেন উইলবার।',
  svg: svg(``, `<defs>${P.grad('q7', '#b3e5fc', '#e1f5fe')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q7)"/>${P.cloud(200, 480, .9)}${P.cloud(880, 380, .7)}${dunes}${T(540, 400, '১৯০৩', 100, '#01579b')}<g class="pop">${plane(560, 820, 1)}</g>${at(760, 1520, .6, wil('cheer', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'আকাশে মানুষ', { fill: '#01579b', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'প্রথম উড়াল ছিল মাত্র বারো সেকেন্ডের। কিন্তু সেই বারো সেকেন্ডই বদলে দিল পৃথিবী। ছোট্ট শুরুকে কখনো ছোট ভাববেন না। গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}${T(540, 520, '১২ সেকেন্ড', 110, '#e65100')}
${at(320, 1420, .8, wil('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}${at(760, 1420, .8, orv('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'ছোট শুরু, বড় জয়', { fill: '#4e342e', rot: -2, delay: .2, fs: 72 })}
<g transform="translate(540,1600)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'রাইট ভাইদের উড়ার স্বপ্ন', series: 'সাফল্যের গল্প · পর্ব ২৮', episode: 28, scientist: 'রাইট ভাইয়েরা', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'ছোটবেলার এক উড়ন্ত খেলনা থেকে স্বপ্ন। সাইকেলের দোকান চালিয়ে, পাখি দেখে শিখে, বারবার ব্যর্থ হয়েও ১৯০৩ সালে প্রথম উড়লেন রাইট ভাইয়েরা, মাত্র বারো সেকেন্ডের জন্য।' }, scenes);
console.log('ep52:', scenes.length, 'scenes');
