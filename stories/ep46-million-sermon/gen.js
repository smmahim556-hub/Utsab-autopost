// সাফল্যের গল্প · পর্ব ২২: দশ লাখ ডলারের ভাষণ. From the owner's book list (Think and Grow Rich, "Decision"), retold in our
// own words. Preacher Frank Gunsaulus in Chicago dreamed for years of a new kind of college needing a million dollars. One
// day he decided to get it within a week, announced a sermon "What I would do with a million dollars", and preached it
// with all his heart. Meat-packer Philip Armour came up afterwards and gave the million; the school became Armour Institute.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const gun = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#4e342e', outfit: 'coat', cloth: '#263238', legsColor: '#212121' });
const armour = person({ skin: '#f6d2b0', hair: 'bald', hairColor: '#eeeeee', beard: 'short', beardColor: '#eeeeee', outfit: 'coat', cloth: '#5d4037', legsColor: '#212121' });
const aud = i => person({ skin: ['#e8b98e', '#f6d2b0', '#f3c9a0'][i % 3], hair: ['short', 'bald', 'short'][i % 3], hairColor: ['#212121', '#9e9e9e', '#3e2723'][i % 3], outfit: 'coat', cloth: ['#37474f', '#1b5e20', '#4a148c', '#6d4c41'][i % 4], legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const school = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-260" y="-120" width="520" height="280" fill="#ffe0b2" stroke="${O}" stroke-width="8"/><path d="M-290 -120 L0 -260 L290 -120Z" fill="#c62828" stroke="${O}" stroke-width="8" stroke-linejoin="round"/>${[-180, -60, 60, 180].map(x => `<rect x="${x - 30}" y="-70" width="60" height="80" fill="#90caf9" stroke="${O}" stroke-width="5"/>`).join('')}<rect x="-45" y="50" width="90" height="110" fill="#6d4c41" stroke="${O}" stroke-width="6"/></g>`;
const pulpit = `<rect x="390" y="1270" width="300" height="200" fill="#8d6e63" stroke="${O}" stroke-width="8"/><rect x="370" y="1250" width="340" height="40" fill="#6d4c41" stroke="${O}" stroke-width="7"/>`;
const money = (x, y) => `<g transform="translate(${x},${y})"><g class="pop"><rect x="-260" y="-110" width="520" height="220" rx="24" fill="#a5d6a7" stroke="${O}" stroke-width="8"/>${T(0, 30, '১০ লাখ $', 92, '#1b5e20')}</g></g>`;

const scenes = [];
scenes.push({ narration: 'শিকাগোর এক তরুণ ধর্মপ্রচারক ফ্র্যাঙ্ক গানসলাস বহু বছর ধরে একটা নতুন ধরনের কলেজের স্বপ্ন দেখতেন।',
  svg: svg(``, `${bg('#e3f2fd', '#a5d6a7')}<g class="pop">${school(540, 560, .85)}</g>${at(540, 1460, .9, gun('think', { mouth: 'smile', brows: 'think', px: 0 }))}
${P.label(540, 200, 'কলেজের স্বপ্ন', { fill: '#1565c0', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'কিন্তু সেই কলেজ গড়তে লাগবে দশ লাখ ডলার। এত টাকা কোথায় পাবেন?',
  svg: svg(``, `${bg('#fff8e1', '#ffcc80')}${money(540, 600)}<g transform="translate(860,420)"><g class="pop" style="animation-delay:.3s">${P.burst(0, 0, 80, '#ffca28')}${T(0, 30, '?', 90, '#4e342e')}</g></g>${at(540, 1460, .9, gun('hips', { mouth: 'hmm', brows: 'think', px: 0 }))}
${P.label(540, 200, 'এত টাকা কোথায়?', { fill: '#e65100', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'একদিন তিনি সিদ্ধান্ত নিলেন, আর অপেক্ষা নয়। এক সপ্তাহের মধ্যেই টাকা জোগাড় করবেন।',
  svg: svg(``, `${bg('#ede7f6', '#b39ddb')}<g transform="translate(540,580)"><g class="pop"><rect x="-230" y="-150" width="460" height="300" rx="20" fill="#fff" stroke="${O}" stroke-width="8"/><rect x="-230" y="-150" width="460" height="80" rx="20" fill="#e53935" stroke="${O}" stroke-width="8"/>${T(0, 70, '৭ দিন', 110, '#4527a0')}</g></g>${at(540, 1460, .9, gun('point', { mouth: 'shout', brows: 'angry', px: 0 }))}
${P.label(540, 200, 'এক সপ্তাহেই!', { fill: '#4527a0', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'তিনি পত্রিকায় ঘোষণা দিলেন, রবিবার ভাষণ দেবেন: দশ লাখ ডলার পেলে আমি কী করতাম।',
  svg: svg(``, `${bg('#eceff1', '#90a4ae')}<g transform="translate(540,620)"><g class="pop"><rect x="-300" y="-220" width="600" height="440" fill="#fafafa" stroke="${O}" stroke-width="8"/><rect x="-270" y="-190" width="540" height="24" fill="#9e9e9e"/>${T(0, -80, 'রবিবারের ভাষণ', 56, '#263238')}${T(0, 10, 'দশ লাখ ডলার', 64, '#c62828')}${T(0, 90, 'পেলে কী করতাম', 56, '#263238')}</g></g>
${P.label(540, 200, 'পত্রিকায় ঘোষণা', { fill: '#455a64', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'রবিবার তিনি মন প্রাণ ঢেলে বললেন, কলেজটা কেমন হবে, কত তরুণ সেখানে শিখবে।',
  svg: svg(``, `${bg('#fff3e0', '#bcaaa4')}${at(540, 1460, .8, gun('point', { mouth: 'shout', brows: 'up', px: 0 }))}${pulpit}${[-60, 180, 900, 1140].map((x, i) => `<g class="pop" style="animation-delay:${i * .1}s">${at(x, 1700, .6, aud(i)('stand', { mouth: 'o', brows: 'up', px: x < 540 ? 6 : -6 }))}</g>`).join('')}<g class="pop">${school(540, 420, .45)}</g>
${P.label(540, 200, 'মন প্রাণ ঢেলে', { fill: '#e65100', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'ভাষণ শেষে সামনের সারি থেকে উঠে এলেন বড় ব্যবসায়ী ফিলিপ আর্মার।',
  svg: svg(``, `${bg('#e8f5e9', '#a5d6a7')}${at(300, 1460, .85, gun('stand', { mouth: 'o', brows: 'up', px: 8 }))}${at(780, 1460, .9, armour('point', { mouth: 'smile', brows: 'up', px: -8 }))}
${P.label(540, 200, 'ফিলিপ আর্মার', { fill: '#2e7d32', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'আর্মার বললেন, তোমার কথা আমার ভালো লেগেছে। কাল আমার অফিসে এসো, দশ লাখ ডলার দেব।',
  svg: svg(``, `<defs>${P.grad('q7', '#fff8e1', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q7)"/>${P.rays(540, 560, '#ffe082', .32)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffcc80" stroke="${O}" stroke-width="6"/>${money(540, 560)}${at(300, 1460, .85, gun('hips', { mouth: 'grin', brows: 'up', px: 8 }))}${at(780, 1460, .9, armour('offer', { mouth: 'grin', brows: 'up', px: -8 }))}
${P.label(540, 200, 'স্বপ্ন পূরণ', { fill: '#e65100', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'বছরের পর বছর স্বপ্ন ছিল, টাকা এল এক সিদ্ধান্তে। দশ লাখ ডলারের ভাষণের গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, gun('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'সিদ্ধান্তের শক্তি', { fill: '#4e342e', rot: -2, delay: .2, fs: 72 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'দশ লাখ ডলারের ভাষণ', series: 'সাফল্যের গল্প · পর্ব ২২', episode: 22, scientist: 'ফ্র্যাঙ্ক গানসলাস', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'কলেজের জন্য দশ লাখ ডলার চাই। ফ্র্যাঙ্ক গানসলাস ঠিক করলেন এক সপ্তাহেই জোগাড় করবেন, আর এক ভাষণেই তা পেয়ে গেলেন ফিলিপ আর্মারের কাছ থেকে।' }, scenes);
console.log('ep46:', scenes.length, 'scenes');
