// সাফল্যের গল্প · পর্ব ১২: ষাটে নতুন শুরু, মেরি ড্রেসলার. From 'Think and Grow Rich' (owner's book), retold in our own words.
// As the book tells it: the actress Marie Dressler, at about sixty, was broke, with no money and no work. She went after
// the breaks anyway and got them; her persistence brought a great triumph late in life, long after the age when most
// people give up on ambition. Hill's point: persistence has no age limit.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const marie = person({ skin: '#f6d2b0', hair: 'long', hairColor: '#bdbdbd', outfit: 'robe', cloth: '#6a1b9a', legsColor: '#4a148c' });
const boss = person({ skin: '#e0ac69', hair: 'short', hairColor: '#212121', outfit: 'coat', cloth: '#263238', legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const floor = (c = '#8d6e63') => `<rect x="-800" y="1330" width="2680" height="590" fill="${c}" stroke="${O}" stroke-width="6"/>`;
const room = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/>${floor(f)}`;
const wallet = `<g transform="translate(540,560)"><rect x="-170" y="-100" width="340" height="200" rx="22" fill="#795548" stroke="${O}" stroke-width="7"/>${T(0, 28, 'খালি', 70, '#fff')}</g>`;
const cal = `<g transform="translate(540,520)"><rect x="-190" y="-170" width="380" height="340" rx="18" fill="#fff" stroke="${O}" stroke-width="7"/><rect x="-190" y="-170" width="380" height="90" rx="18" fill="#c62828" stroke="${O}" stroke-width="7"/>${T(0, -105, 'বয়স', 52, '#fff')}${T(0, 110, '৬০', 150, '#37474f')}</g>`;
const door = (x, open) => `<g transform="translate(${x},860)"><rect x="-150" y="-330" width="300" height="470" fill="#6d4c41" stroke="${O}" stroke-width="7"/>${open ? `<rect x="-150" y="-330" width="300" height="470" fill="#fff59d" stroke="${O}" stroke-width="7"/><path d="M-150 -330 L-60 -290 L-60 180 L-150 140Z" fill="#8d6e63" stroke="${O}" stroke-width="6"/>` : `<circle cx="100" cy="-90" r="16" fill="#ffd54f" stroke="${O}" stroke-width="5"/>`}</g>`;
const camera = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-90" width="240" height="160" rx="16" fill="#212121" stroke="${O}" stroke-width="6"/><circle cx="-60" cy="-130" r="55" fill="#424242" stroke="${O}" stroke-width="6"/><circle cx="70" cy="-130" r="55" fill="#424242" stroke="${O}" stroke-width="6"/><rect x="120" y="-40" width="90" height="60" fill="#616161" stroke="${O}" stroke-width="5"/><path d="M-20 70 L-90 300 M20 70 L90 300 M0 70 L0 300" stroke="${O}" stroke-width="10"/></g>`;
const star = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -110 L32 -34 L110 -34 L46 14 L70 92 L0 46 L-70 92 L-46 14 L-110 -34 L-32 -34Z" fill="#ffd54f" stroke="${O}" stroke-width="6" stroke-linejoin="round"/></g>`;
const trophy = `<g transform="translate(540,500)"><path d="M-110 -120 L110 -120 L90 40 Q0 110 -90 40Z" fill="#ffca28" stroke="${O}" stroke-width="7"/><path d="M-110 -90 Q-190 -90 -170 -10 Q-150 40 -95 30 M110 -90 Q190 -90 170 -10 Q150 40 95 30" fill="none" stroke="${O}" stroke-width="10"/><rect x="-25" y="70" width="50" height="70" fill="#ffb300" stroke="${O}" stroke-width="6"/><rect x="-90" y="140" width="180" height="50" rx="8" fill="#6d4c41" stroke="${O}" stroke-width="6"/></g>`;

const scenes = [];
scenes.push({ narration: 'মেরি ড্রেসলার ছিলেন একজন অভিনেত্রী। একসময় মঞ্চে তাঁর বেশ নামডাক ছিল।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#4a148c"/>${P.rays(540, 600, '#fff59d', .25)}${floor('#8d6e63')}${at(540, 1420, .95, marie('hips', { mouth: 'grin', brows: 'up', px: 0 }), '')}
${P.label(540, 230, 'মঞ্চের অভিনেত্রী', { fill: '#6a1b9a', rot: -2, delay: .2, fs: 70 })}`) });
scenes.push({ narration: 'কিন্তু সময় বদলাল। ধীরে ধীরে কাজ কমতে কমতে একদিন হাতে কোনো কাজই রইল না, টাকাও ফুরিয়ে গেল।',
  svg: svg(``, `${room('#cfd8dc', '#90a4ae')}${wallet}${at(540, 1460, .85, marie('think', { mouth: 'frown', brows: 'think', px: 0 }), '')}
${P.label(540, 200, 'কাজ নেই, টাকা নেই', { fill: '#455a64', rot: -2, delay: .2, fs: 70 })}`) });
scenes.push({ narration: 'বয়স তখন প্রায় ষাট। এই বয়সে বেশির ভাগ মানুষ নতুন কিছুর স্বপ্ন দেখা ছেড়ে দেয়।',
  svg: svg(``, `${room('#eceff1', '#90a4ae')}${cal}${at(540, 1460, .85, marie('stand', { mouth: 'hmm', brows: 'normal', px: 0 }), '')}
${P.label(540, 200, 'ষাট বছর বয়স', { fill: '#c62828', rot: -2, delay: .2, fs: 72 })}`) });
scenes.push({ narration: 'মেরি কিন্তু ঘরে বসে থাকলেন না। তিনি নিজেই সুযোগের খোঁজে বের হলেন, এক দরজা থেকে আরেক দরজায়।',
  svg: svg(``, `${room('#fff8e1', '#a1887f')}${door(120, false)}${door(960, false)}${at(540, 1460, .85, marie('point', { mouth: 'smile', brows: 'up', px: 6 }), '')}
${P.label(540, 200, 'সুযোগের খোঁজে', { fill: '#e65100', rot: -2, delay: .2, fs: 72 })}`) });
scenes.push({ narration: 'অনেক জায়গা থেকে খালি হাতে ফিরতে হলো। তবু তিনি থামলেন না, আবার চেষ্টা করলেন।',
  svg: svg(``, `${room('#e3f2fd', '#90a4ae')}<g transform="translate(540,640)"><g class="pop">${P.burst(0, 0, 140, '#ef5350')}${T(0, 28, 'না!', 90, '#fff')}</g></g>${at(540, 1460, .85, marie('hips', { mouth: 'grin', brows: 'angry', px: 0 }), '')}
${P.label(540, 200, 'আবার চেষ্টা', { fill: '#2e7d32', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'শেষ পর্যন্ত একটা দরজা খুলল। সিনেমায় কাজের সুযোগ পেলেন মেরি।',
  svg: svg(``, `<defs>${P.grad('d6', '#fff8e1', '#ffecb3')}</defs><rect x="-800" width="2680" height="1920" fill="url(#d6)"/>${floor('#a1887f')}${camera(-60, 1100, 1)}${at(380, 1460, .85, marie('offer', { mouth: 'grin', brows: 'up', px: 6 }), '')}${at(820, 1460, .85, boss('stand', { mouth: 'smile', brows: 'normal', px: -6 }), '')}
${P.label(540, 200, 'দরজা খুলল', { fill: '#e65100', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'আর সেই সিনেমায় তিনি এত ভালো করলেন যে জিতে নিলেন সেরা অভিনেত্রীর সম্মান। হয়ে উঠলেন সেই সময়ের সবচেয়ে জনপ্রিয় তারকাদের একজন।',
  svg: svg(``, `<defs>${P.grad('d7', '#fff3e0', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#d7)"/>${P.rays(540, 650, '#ffcc80', .32)}${floor('#bcaaa4')}
<g class="pop">${trophy}</g><g class="pop" style="animation-delay:.3s">${star(200, 440, .8)}</g><g class="pop" style="animation-delay:.5s">${star(880, 440, .8)}</g>
${at(540, 1460, .85, marie('point', { mouth: 'grin', brows: 'up', px: 0 }), '')}
${P.label(540, 200, 'সেরা অভিনেত্রী', { fill: '#e65100', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'মেরির গল্প বলে, লেগে থাকার কোনো বয়স নেই। ষাটেও নতুন করে শুরু করা যায়। মেরির গল্প এখানেই শেষ।', caption: 'মেরির গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('d8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#d8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, marie('stand', { mouth: 'smile', brows: 'normal', px: 0 }), '')}
${P.label(540, 200, 'মেরির গল্প শেষ', { fill: '#4e342e', rot: -2, delay: .2, fs: 68 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'ষাটে নতুন শুরু', series: 'সাফল্যের গল্প · পর্ব ১২', episode: 12, scientist: 'মেরি ড্রেসলার', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'প্রায় ষাট বছর বয়সে কাজ আর টাকা দুটোই হারালেন অভিনেত্রী মেরি ড্রেসলার। তবু সুযোগের খোঁজে লেগে থেকে সিনেমায় হলেন সেরা অভিনেত্রী।' }, scenes);
console.log('ep36:', scenes.length, 'scenes');
