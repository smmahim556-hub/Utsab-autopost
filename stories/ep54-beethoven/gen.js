// সাফল্যের গল্প · পর্ব ৩০: বধির বিটোফেনের সুর. Retold in our own words from well-known facts: Ludwig van Beethoven, a
// celebrated pianist and composer in Vienna, began losing his hearing in his late twenties; in despair he nearly gave up,
// but chose to keep composing. Almost totally deaf, he wrote the Ninth Symphony; at its 1824 premiere he could not hear the
// applause until a singer turned him round to see the audience cheering.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const bee = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#3e2723', outfit: 'coat', cloth: '#263238', legsColor: '#212121' });
const old = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#9e9e9e', outfit: 'coat', cloth: '#263238', legsColor: '#212121' });
const fan = i => person({ skin: ['#f6d2b0', '#e8b98e', '#f3c9a0'][i % 3], hair: ['short', 'long', 'bald'][i % 3], hairColor: ['#212121', '#5d4037', '#9e9e9e'][i % 3], outfit: ['coat', 'robe', 'coat'][i % 3], cloth: ['#1565c0', '#6a1b9a', '#2e7d32'][i % 3], legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const N = (x, y, fs, c, o = 1) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="DejaVu Sans" font-size="${fs}" fill="${c}" opacity="${o}">♪</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const piano = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-260" y="-260" width="520" height="200" rx="16" fill="#3e2723" stroke="${O}" stroke-width="8"/><rect x="-240" y="-70" width="480" height="60" fill="#fafafa" stroke="${O}" stroke-width="6"/>${Array.from({ length: 11 }, (_, i) => `<line x1="${-240 + (i + 1) * 40}" y1="-70" x2="${-240 + (i + 1) * 40}" y2="-10" stroke="${O}" stroke-width="3"/>`).join('')}${Array.from({ length: 10 }, (_, i) => i % 7 === 2 || i % 7 === 6 ? '' : `<rect x="${-214 + i * 40}" y="-70" width="20" height="35" fill="${O}"/>`).join('')}<rect x="-250" y="-10" width="30" height="230" fill="#3e2723" stroke="${O}" stroke-width="6"/><rect x="220" y="-10" width="30" height="230" fill="#3e2723" stroke="${O}" stroke-width="6"/></g>`;
const paper = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-170" width="260" height="340" fill="#fffdf5" stroke="${O}" stroke-width="6"/>${[-120, -60, 0, 60, 120].map(yy => `<line x1="-110" y1="${yy}" x2="110" y2="${yy}" stroke="#90a4ae" stroke-width="4"/>`).join('')}${N(-60, -40, 70, '#263238')}${N(30, 30, 70, '#263238')}${N(70, -90, 60, '#263238')}</g>`;
const hat = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-40" y="-70" width="80" height="70" fill="#212121" stroke="${O}" stroke-width="5"/><rect x="-65" y="-6" width="130" height="14" fill="#212121" stroke="${O}" stroke-width="5"/></g>`;

const scenes = [];
scenes.push({ narration: 'ভিয়েনা শহরে সবাই চিনত এক তরুণ সুরকারকে, লুডভিগ ফান বিটোফেন। তাঁর পিয়ানোর সুরে মুগ্ধ হতো সবাই।',
  svg: svg(``, `${bg('#fff8e1', '#d7ccc8')}<g class="pop">${N(300, 560, 120, '#6d4c41')}${N(540, 470, 150, '#c62828')}${N(780, 580, 110, '#1565c0')}</g>${at(540, 1460, .85, bee('hold', { mouth: 'smile', brows: 'normal', px: 0 }))}${piano(540, 1290, .9)}
${P.label(540, 200, 'সুরের জাদুকর', { fill: '#6d4c41', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'কিন্তু ত্রিশ বছর হওয়ার আগেই তিনি টের পেলেন, কানে আর আগের মতো শুনতে পাচ্ছেন না।',
  svg: svg(``, `${bg('#eceff1', '#b0bec5')}<g class="pop">${N(280, 560, 110, '#90a4ae', .7)}${N(500, 480, 120, '#90a4ae', .45)}${N(740, 560, 100, '#90a4ae', .25)}</g><g transform="translate(820,820)"><g class="pop">${P.burst(0, 0, 80, '#ffca28')}${T(0, 30, '?', 90, '#4e342e')}</g></g>${at(500, 1460, .85, bee('think', { mouth: 'o', brows: 'up', px: 6 }))}
${P.label(540, 200, 'শোনা কমে যাচ্ছে', { fill: '#455a64', rot: -2, delay: .2, fs: 78 })}`) });
scenes.push({ narration: 'একজন সুরকার যদি শুনতেই না পান, তাহলে কী হবে? হতাশায় ভেঙে পড়লেন তিনি। মনে হলো সব শেষ।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#37474f"/><rect x="-800" y="1330" width="2680" height="590" fill="#263238" stroke="${O}" stroke-width="6"/><rect x="380" y="380" width="320" height="400" fill="#546e7a" stroke="${O}" stroke-width="8"/><line x1="540" y1="380" x2="540" y2="780" stroke="${O}" stroke-width="6"/><line x1="380" y1="580" x2="700" y2="580" stroke="${O}" stroke-width="6"/>${at(540, 1460, .85, bee('stand', { mouth: 'frown', brows: 'up', px: 0 }))}
${P.label(540, 200, 'সব শেষ?', { fill: '#78909c', rot: -2, delay: .2, fs: 90 })}`) });
scenes.push({ narration: 'কিন্তু তিনি ঠিক করলেন, হার মানবেন না। মাথার ভেতরের সুর তিনি লিখে রাখবেন কাগজে।',
  svg: svg(``, `<defs>${P.grad('q4', '#fff3e0', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q4)"/>${P.rays(540, 600, '#ffcc80', .3)}<rect x="-800" y="1330" width="2680" height="590" fill="#ffcc80" stroke="${O}" stroke-width="6"/><g class="pop">${paper(540, 560, 1.1)}</g>${at(540, 1460, .85, bee('hips', { mouth: 'smile', brows: 'angry', px: 0 }))}
${P.label(540, 200, 'সুর থামবে না', { fill: '#e65100', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'বছরের পর বছর তিনি সুর লিখে গেলেন। কান প্রায় পুরোপুরি বন্ধ, তবু তৈরি হলো তাঁর সবচেয়ে বিখ্যাত সুর, নবম সিম্ফনি।',
  svg: svg(``, `${bg('#efebe9', '#bcaaa4')}<g class="pop">${paper(250, 620, .8)}${paper(540, 560, .9)}${paper(830, 620, .8)}</g>${at(540, 1460, .85, old('think', { mouth: 'hmm', brows: 'think', px: 0 }))}
${P.label(540, 200, 'নবম সিম্ফনি', { fill: '#4e342e', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: '১৮২৪ সালে মঞ্চে প্রথমবার বাজল সেই সুর। বিটোফেন নিজে দাঁড়িয়ে ছিলেন মঞ্চে, কিন্তু কিছুই শুনতে পাচ্ছিলেন না।',
  svg: svg(``, `${bg('#4a148c', '#6d4c41')}<path d="M-800 0 L300 0 Q200 500 260 1330 L-800 1330Z M1880 0 L780 0 Q880 500 820 1330 L1880 1330Z" fill="#b71c1c" stroke="${O}" stroke-width="6"/>${T(540, 400, '১৮২৪', 100, '#ffca28')}<g class="pop">${N(380, 640, 100, '#ffca28')}${N(700, 600, 110, '#ffca28')}</g>${at(540, 1460, .85, old('cheer', { mouth: 'hmm', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'মঞ্চে নবম সিম্ফনি', { fill: '#6a1b9a', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'সুর শেষ হলো। দর্শকেরা দাঁড়িয়ে হাততালি দিচ্ছে, টুপি ওড়াচ্ছে। একজন গায়িকা তাঁকে ঘুরিয়ে দিতেই তিনি দেখলেন সেই দৃশ্য।',
  svg: svg(``, `${bg('#fff3e0', '#ffcc80')}${[110, 330, 750, 970].map((x, i) => at(x, 1460, .55, fan(i)('cheer', { mouth: 'grin', brows: 'up', px: 0 }, i % 2 ? '' : hat(196, -800, 1.4)))).join('')}${at(540, 1460, .72, old('stand', { mouth: 'o', brows: 'up', px: 0 }))}<g transform="translate(540,520)"><g class="pop">${P.burst(0, 0, 150, '#ffca28')}${T(0, 30, 'হাততালি!', 62, '#4e342e')}</g></g>
${P.label(540, 200, 'দর্শকের ভালোবাসা', { fill: '#e65100', rot: -2, delay: .2, fs: 74 })}`) });
scenes.push({ narration: 'কান হারিয়েও বিটোফেন পৃথিবীকে দিলেন অমর সুর। বাধা যত বড়ই হোক, ভেতরের সুর থামাবেন না। গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}<g class="pop">${N(300, 600, 110, '#6d4c41')}${N(780, 600, 110, '#c62828')}</g>
${at(540, 1420, 1, old('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'ভেতরের সুর থামাবেন না', { fill: '#4e342e', rot: -2, delay: .2, fs: 62 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'বধির বিটোফেনের সুর', series: 'সাফল্যের গল্প · পর্ব ৩০', episode: 30, scientist: 'বিটোফেন', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'তরুণ বয়সেই শোনার ক্ষমতা হারাতে শুরু করেন সুরকার বিটোফেন। হতাশা কাটিয়ে মাথার ভেতরের সুর লিখে গেলেন, আর প্রায় বধির অবস্থায় তৈরি করলেন নবম সিম্ফনি।' }, scenes);
console.log('ep54:', scenes.length, 'scenes');
