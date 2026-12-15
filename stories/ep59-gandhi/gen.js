// সাফল্যের গল্প · পর্ব ৩৫: গান্ধী, টাকা ছাড়াই লাখো মানুষের আস্থা. Retold in our own words from well-known facts: as a young
// lawyer in South Africa (1893) Gandhi was thrown off a train for his skin colour; he chose to fight injustice without
// violence; back in India he lived simply and spun his own cloth; with no money or army, in 1930 he walked about 385 km to
// the sea at Dandi to make salt in protest, and thousands joined him. His non-violent movement won millions of hearts.
const { O, person, props: P, svg, writeEpisode } = require('../lib');

const young = person({ skin: '#b07a4f', hair: 'short', hairColor: '#212121', outfit: 'coat', cloth: '#37474f', legsColor: '#263238' });
const gan = person({ skin: '#b07a4f', hair: 'bald', hairColor: '#9e9e9e', outfit: 'robe', cloth: '#fafafa', legsColor: '#8d6e63' });
const folk = i => person({ skin: ['#a0522d', '#c68642', '#8d5524', '#b07a4f'][i % 4], hair: ['short', 'long', 'short', 'bald'][i % 4], hairColor: ['#212121', '#212121', '#3e2723', '#9e9e9e'][i % 4], outfit: ['tunic', 'robe', 'tunic', 'robe'][i % 4], cloth: ['#fafafa', '#ef6c00', '#e0e0e0', '#2e7d32'][i % 4], legsColor: '#5d4037' });
const off = person({ skin: '#f3c9a0', hair: 'short', hairColor: '#5d4037', outfit: 'coat', cloth: '#1a237e', legsColor: '#212121' });
const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
const T = (x, y, t, fs, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="${fs}" fill="${c}">${t}</text>`;
const bg = (c, f) => `<rect x="-800" width="2680" height="1920" fill="${c}"/><rect x="-800" y="1330" width="2680" height="590" fill="${f}" stroke="${O}" stroke-width="6"/>`;
const GL = `<g fill="none" stroke="${O}" stroke-width="5"><circle cx="-30" cy="-660" r="26"/><circle cx="30" cy="-660" r="26"/><line x1="-4" y1="-660" x2="4" y2="-660"/></g>`;
const STAFF = `<line x1="60" y1="-760" x2="60" y2="0" stroke="#6d4c41" stroke-width="16" stroke-linecap="round"/>`;
const train = (x, y) => `<g transform="translate(${x},${y})"><rect x="-420" y="-360" width="840" height="320" rx="20" fill="#795548" stroke="${O}" stroke-width="8"/>${[-320, -140, 40, 220].map(xx => `<rect x="${xx}" y="-310" width="120" height="110" fill="#ffe082" stroke="${O}" stroke-width="6"/>`).join('')}${[-300, 300].map(xx => `<circle cx="${xx}" cy="-30" r="55" fill="#424242" stroke="${O}" stroke-width="7"/>`).join('')}</g>`;
const bag = (x, y) => `<g transform="translate(${x},${y})"><rect x="-70" y="-90" width="140" height="90" rx="10" fill="#8d6e63" stroke="${O}" stroke-width="6"/><path d="M-30 -90 Q0 -130 30 -90" fill="none" stroke="${O}" stroke-width="6"/></g>`;
const charkha = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-170" r="150" fill="none" stroke="#6d4c41" stroke-width="12"/>${[0, 30, 60, 90, 120, 150].map(a => `<line x1="0" y1="-310" x2="0" y2="-30" transform="rotate(${a} 0 -170)" stroke="#8d6e63" stroke-width="6"/>`).join('')}<circle cx="0" cy="-170" r="18" fill="#6d4c41"/><rect x="-200" y="-10" width="400" height="30" fill="#6d4c41" stroke="${O}" stroke-width="6"/><line x1="0" y1="-170" x2="0" y2="-10" stroke="#6d4c41" stroke-width="14"/></g>`;
const pocket = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110 -100 L110 -100 L90 100 Q0 140 -90 100Z" fill="#fff" stroke="${O}" stroke-width="7"/>${T(0, 30, '০', 100, '#c62828')}</g>`;

const scenes = [];
scenes.push({ narration: '১৮৯৩ সাল, দক্ষিণ আফ্রিকা। তরুণ উকিল মোহনদাস গান্ধীর কাছে প্রথম শ্রেণির টিকিট ছিল। তবু গায়ের রঙের জন্য তাঁকে ট্রেন থেকে নামিয়ে দেওয়া হলো।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#263238"/>${P.stars(20)}<rect x="-800" y="1330" width="2680" height="590" fill="#37474f" stroke="${O}" stroke-width="6"/>${train(540, 1100)}${at(830, 1460, .62, off('point', { mouth: 'shout', brows: 'angry', px: -6 }))}${at(300, 1460, .7, young('stand', { mouth: 'frown', brows: 'up', px: 6 }))}${bag(470, 1450)}${T(540, 400, '১৮৯৩', 96, '#ffca28')}
${P.label(540, 200, 'অপমানের রাত', { fill: '#ffca28', rot: -2, delay: .2, fs: 86 })}`) });
scenes.push({ narration: 'সেই রাতে তিনি ঠিক করলেন, অন্যায়ের বিরুদ্ধে লড়বেন। কিন্তু অস্ত্র দিয়ে নয়, শান্তির পথে।',
  svg: svg(``, `<defs>${P.grad('q2', '#e8f5e9', '#fff')}</defs><rect x="-800" width="2680" height="1920" fill="url(#q2)"/>${P.rays(540, 620, '#c8e6c9', .4)}<rect x="-800" y="1330" width="2680" height="590" fill="#a5d6a7" stroke="${O}" stroke-width="6"/><g transform="translate(540,560)"><g class="pop"><rect x="-320" y="-90" width="640" height="180" rx="45" fill="#fff" stroke="${O}" stroke-width="8"/>${T(0, 26, 'শান্তির পথে', 80, '#2e7d32')}</g></g>${at(540, 1460, .85, young('hips', { mouth: 'smile', brows: 'angry', px: 0 }))}
${P.label(540, 200, 'অহিংসার পথ', { fill: '#2e7d32', rot: -2, delay: .2, fs: 86 })}`) });
scenes.push({ narration: 'দেশে ফিরে গান্ধী বেছে নিলেন একেবারে সাদাসিধে জীবন। নিজের কাপড় নিজেই চরকায় বুনতেন।',
  svg: svg(``, `${bg('#fff8e1', '#d7ccc8')}${charkha(720, 1330, 1.2)}${at(300, 1460, .82, gan('hold', { mouth: 'smile', brows: 'normal', px: 4 }, GL))}
${P.label(540, 200, 'সাদাসিধে জীবন', { fill: '#6d4c41', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'তাঁর কোনো টাকা ছিল না, কোনো সেনাবাহিনী ছিল না। ছিল শুধু সততা আর মানুষের বিশ্বাস।',
  svg: svg(``, `${bg('#eceff1', '#b0bec5')}<g class="pop">${pocket(260, 620, 1)}</g><g transform="translate(800,620)"><g class="pop">${P.burst(0, 0, 130, '#ffca28')}${T(0, 26, 'বিশ্বাস', 64, '#4e342e')}</g></g>${at(540, 1460, .85, gan('offer', { mouth: 'smile', brows: 'normal', px: 0 }, GL))}
${P.label(540, 200, 'টাকা নেই, আছে আস্থা', { fill: '#455a64', rot: -2, delay: .2, fs: 70 })}`) });
scenes.push({ narration: '১৯৩০ সালে লবণের ওপর অন্যায় কর তুলে দেওয়ার দাবিতে তিনি হাঁটা শুরু করলেন সমুদ্রের দিকে। প্রায় চারশো কিলোমিটার পথ।',
  svg: svg(``, `${bg('#fff3e0', '#e9d9b8')}<path d="M-800 1500 Q540 1380 1880 1500" fill="none" stroke="#d7ccc8" stroke-width="40"/>${T(540, 400, '১৯৩০', 100, '#e65100')}${at(700, 1460, .85, gan('hold', { mouth: 'smile', brows: 'normal', px: 0 }, GL + STAFF))}${at(300, 1460, .6, folk(0)('stand', { mouth: 'smile', brows: 'normal', px: 0 }))}
${P.label(540, 200, 'লবণ যাত্রা', { fill: '#e65100', rot: -2, delay: .2, fs: 90 })}`) });
scenes.push({ narration: 'যেতে যেতে গ্রামের পর গ্রাম থেকে মানুষ যোগ দিল। হাজার হাজার মানুষ হাঁটল তাঁর পেছনে।',
  svg: svg(``, `${bg('#e8f5e9', '#c5e1a5')}${[[100, .45], [260, .5], [420, .45], [620, .5], [780, .45], [960, .5]].map(([x, s], i) => at(x, 1330, s, folk(i)('cheer', { mouth: 'grin', brows: 'up', px: 0 }))).join('')}${at(540, 1600, .7, gan('hold', { mouth: 'smile', brows: 'normal', px: 0 }, GL + STAFF))}
${P.label(540, 200, 'হাজারো মানুষ', { fill: '#2e7d32', rot: -2, delay: .2, fs: 86 })}`) });
scenes.push({ narration: 'সমুদ্রতীরে পৌঁছে তিনি তুলে নিলেন এক মুঠো লবণ। ছোট্ট সেই কাজ নাড়িয়ে দিল গোটা দেশ।',
  svg: svg(``, `<rect x="-800" width="2680" height="1920" fill="#b3e5fc"/>${P.sea(820)}<rect x="-800" y="1100" width="2680" height="820" fill="#ffe0b2" stroke="${O}" stroke-width="6"/>${at(540, 1520, .9, gan('offer', { mouth: 'smile', brows: 'up', px: 0 }, GL + `<g transform="translate(250,-500)"><circle r="40" fill="#fff" stroke="${O}" stroke-width="6"/>${[[-14, -8], [10, -12], [0, 10], [16, 8]].map(([a, b]) => `<rect x="${a - 6}" y="${b - 6}" width="12" height="12" fill="#eceff1" stroke="${O}" stroke-width="2"/>`).join('')}</g>`))}
${P.label(540, 200, 'এক মুঠো লবণ', { fill: '#0277bd', rot: -2, delay: .2, fs: 84 })}`) });
scenes.push({ narration: 'টাকা নয়, অস্ত্র নয়, মানুষের আস্থাই সবচেয়ে বড় শক্তি। গান্ধী সেটাই দেখিয়ে দিলেন। গল্প এখানেই শেষ।', caption: 'গল্প শেষ',
  svg: svg(``, `<defs>${P.grad('m8', '#ffe0a3', '#fff7e0')}</defs><rect x="-800" width="2680" height="1920" fill="url(#m8)"/>${P.rays(540, 520, '#ffc93c', .32)}
${at(540, 1420, 1, gan('stand', { mouth: 'smile', brows: 'normal', px: 0 }, GL))}
${P.label(540, 200, 'আস্থাই আসল শক্তি', { fill: '#4e342e', rot: -2, delay: .2, fs: 70 })}
<g transform="translate(540,1240)"><g class="btn"><rect x="-230" y="-70" width="460" height="130" rx="65" fill="#e63946" stroke="#fff" stroke-width="7"/><text x="0" y="22" text-anchor="middle" font-family="Baloo Da 2" font-weight="800" font-size="72" fill="#fff">ফলো করুন ▸</text></g></g>`) });

writeEpisode(__dirname, { title: 'গান্ধী: আস্থার শক্তি', series: 'সাফল্যের গল্প · পর্ব ৩৫', episode: 35, scientist: 'মহাত্মা গান্ধী', tags: ['#অনুপ্রেরণা', '#সাফল্য'],
  summary: 'ট্রেন থেকে নামিয়ে দেওয়ার অপমান থেকে শুরু। টাকা বা সেনা ছাড়াই, শুধু সততা আর অহিংসায় লাখো মানুষের আস্থা জিতলেন গান্ধী। লবণ যাত্রায় তাঁর পেছনে হাঁটল হাজারো মানুষ।' }, scenes);
console.log('ep59:', scenes.length, 'scenes');
