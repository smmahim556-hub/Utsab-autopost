// সাফল্যের গল্প · পর্ব ১৮: রাতের অদৃশ্য সভা. From the owner's book list (Think and Grow Rich), retold in our own words.
// Hill describes holding an imaginary nightly council of nine men he admired (Emerson, Paine, Edison, Darwin, Lincoln,
// Burbank, Napoleon, Ford, Carnegie), asking each for a quality (Edison persistence, Lincoln justice and patience,
// Ford self-confidence). He says plainly it was pure imagination, yet it reshaped his character.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const hill = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#4e342e', outfit: 'coat', cloth: '#455a64', legsColor: '#263238' });
const guest = i => person({ skin: ['#f6d2b0', '#f3c9a0', '#e8b98e'][i % 3], hair: ['bald', 'short', 'short'][i % 3], hairColor: ['#eeeeee', '#3e2723', '#9e9e9e'][i % 3], beard: i % 4 === 1 ? 'short' : undefined, beardColor: '#5d4037', outfit: 'coat', cloth: ['#37474f', '#4e342e', '#1a237e', '#263238', '#4a148c'][i % 5], legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const night = () => `<defs>${P.grad('nt', '#1a237e', '#3949ab')}</defs><rect x="-800" width="2680" height="1920" fill="url(#nt)"/>${P.stars(30)}<rect x="-800" y="1330" width="2680" height="590" fill="#283593" stroke="${O}" stroke-width="6"/>`;
const moon = (x, y) => `<circle cx="${x}" cy="${y}" r="90" fill="#fff59d" stroke="${O}" stroke-width="6"/><circle cx="${x + 40}" cy="${y - 25}" r="80" fill="#303f9f"/>`;
const table = (y = 1200) => `<rect x="60" y="${y}" width="960" height="60" rx="14" fill="#8d6e63" stroke="${O}" stroke-width="7"/><rect x="120" y="${y + 60}" width="30" height="150" fill="#6d4c41" stroke="${O}" stroke-width="6"/><rect x="930" y="${y + 60}" width="30" height="150" fill="#6d4c41" stroke="${O}" stroke-width="6"/>`;
const ghosts = (op, y = 1120, s = .38) => `<g opacity="${op}">${Array.from({ length: 9 }, (_, i) => `<g class="pop" style="animation-delay:${i * .08}s">${at(120 + i * 105, y, s, guest(i)('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}</g>`).join('')}</g>`;
const bubble = (x, y, a, b, c) => `<g transform="translate(${x},${y})"><g class="pop"><rect x="-300" y="-80" width="600" height="160" rx="40" fill="#fff" stroke="${O}" stroke-width="7"/>${T(0, -8, a, 52, '#455a64')}${T(0, 58, b, 58, c)}</g></g>`;

const scenes = [];
scenes.push({ narration: 'নেপোলিয়ন হিল প্রতি রাতে ঘুমানোর আগে চোখ বন্ধ করে একটা অদ্ভুত খেলা খেলতেন।',
  svg: svg(``, `${night()}${moon(820, 420)}${at(540, 1460, .9, hill('think', { mouth: 'smile', brows: 'think', px: 0 }))}
${P.label(540, 200, 'রাতের খেলা', { fill: '#ffca28', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'কল্পনায় তিনি বসাতেন একটা সভা, যেখানে থাকতেন তাঁর প্রিয় নয়জন বড় মানুষ।',
  svg: svg(``, `${night()}${moon(880, 380)}${ghosts(.6)}${table()}
${P.label(540, 200, 'অদৃশ্য সভা', { fill: '#7e57c2', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'তাঁদের মধ্যে ছিলেন এডিসন, লিংকন, ফোর্ড, কার্নেগি, ডারউইন আর এমারসন। এঁদের জীবন তাঁকে অনুপ্রাণিত করত।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#ede7f6"/><rect x="-800" y="1330" width="2680" height="590" fill="#b39ddb" stroke="${O}" stroke-width="6"/>
${['এডিসন', 'লিংকন', 'ফোর্ড', 'কার্নেগি', 'ডারউইন', 'এমারসন'].map((n, i) => `<g transform="translate(${[270, 810][i % 2]},${420 + Math.floor(i / 2) * 170})"><g class="pop" style="animation-delay:${i * .15}s"><rect x="-210" y="-60" width="420" height="110" rx="55" fill="#fff" stroke="${O}" stroke-width="6"/>${T(0, 22, n, 62, '#4527a0')}</g></g>`).join('')}
${at(540, 1460, .75, hill('point', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'প্রিয় নয়জন', { fill: '#4527a0', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'সভার সভাপতি হিল নিজে। প্রত্যেকের কাছে তিনি চাইতেন একটা করে গুণ।',
  svg: svg(``, `${night()}${ghosts(.6, 1000, .32)}${table(1080)}${at(540, 1460, .8, hill('point', { mouth: 'shout', brows: 'up', px: 0 }))}
${P.label(540, 200, 'সভাপতি হিল', { fill: '#ffca28', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'এডিসনের কাছে লেগে থাকার জেদ, লিংকনের কাছে ন্যায়বোধ আর ধৈর্য, ফোর্ডের কাছে আত্মবিশ্বাস।',
  svg: svg(``, `<defs>${P.grad('q5', '#fff8e1', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q5)"/><rect x="-800" y="1330" width="2680" height="590" fill="#ffcc80" stroke="${O}" stroke-width="6"/>
${bubble(540, 420, 'এডিসন', 'লেগে থাকার জেদ', '#e65100')}${bubble(540, 620, 'লিংকন', 'ন্যায়বোধ আর ধৈর্য', '#2e7d32')}${bubble(540, 820, 'ফোর্ড', 'আত্মবিশ্বাস', '#1565c0')}
${at(540, 1460, .7, hill('offer', { mouth: 'smile', brows: 'up', px: 0 }))}
${P.label(540, 200, 'একেক জনের একেক গুণ', { fill: '#bf360c', rot: -2, delay: .2, fs: 66 })}`) });
scenes.push({ narration: 'মাস যেতে যেতে কল্পনার সেই মানুষগুলো তাঁর কাছে প্রায় সত্যিকারের মনে হতে লাগল।',
  svg: svg(``, `${night()}${moon(880, 380)}${ghosts(.95)}${table()}<g transform="translate(220,520)"><g class="pop">${P.burst(0, 0, 90, '#ffca28')}${T(0, 30, '!', 100, '#4e342e')}</g></g>
${P.label(540, 200, 'যেন সত্যি!', { fill: '#e53935', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'হিল নিজেই বলেছেন, সভাটা ছিল পুরোপুরি কল্পনা। কিন্তু এই অভ্যাসেই বদলে গেল তাঁর চিন্তা আর চরিত্র।',
  svg: svg(``, `<defs>${P.grad('q7', '#e0f7fa', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q7)"/>${P.rays(540, 560, '#80deea', .3)}<rect x="-800" y="1330" width="2680" height="590" fill="#80cbc4" stroke="${O}" stroke-width="6"/>
<g transform="translate(540,560)"><g class="pop">${P.burst(0, 0, 170, '#26a69a')}${T(0, 24, 'কল্পনা', 66, '#fff')}</g></g>${at(540, 1460, .9, hill('hips', { mouth: 'grin', brows: 'up', px: 0 }))}
${P.label(540, 200, 'কল্পনার শক্তি', { fill: '#00695c', rot: -2, delay: .2, fs: 80 })}`) });
scenes.push({ narration: 'যাঁদের মতো হতে চান, তাঁদের কথা ভাবুন, তাঁদের গুণ শিখুন। হিলের অদৃশ্য সভার গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, hill('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'অদৃশ্য সভার গল্প শেষ', { fill: '#4e342e', rot: -2, delay: .2, fs: 60 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'রাতের অদৃশ্য সভা', series: 'সাফল্যের গল্প · পর্ব ১৮', episode: 18, scientist: 'নেপোলিয়ন হিল', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'প্রতি রাতে কল্পনায় নয়জন প্রিয় বড় মানুষকে নিয়ে সভা বসাতেন নেপোলিয়ন হিল, আর প্রত্যেকের কাছ থেকে শিখতেন একটি করে গুণ।' }, scenes);
console.log('ep42:', scenes.length, 'scenes');
