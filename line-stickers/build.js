// 使い方: FONT_CSS=<@fontsource/mochiy-pop-one/index.css の絶対パス> node build.js
const { chromium } = require('playwright');
const path = require('path');
const L = '#4a3530', W = 5; // 輪郭線
const S = `stroke="${L}" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"`;

// ---- 小物 ----
const at = (x, y, r, s, g) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${g}</g>`;
const scissors = `<path d="M-7 6L-17 -46Q-1 -34 6 2Z" fill="#dfe7ee" ${S} stroke-width="3.500"/><path d="M7 6L17 -46Q1 -34 -6 2Z" fill="#dfe7ee" ${S} stroke-width="3.500"/><circle cx="0" cy="-6" r="2.500" fill="${L}"/>
  <circle cx="-10" cy="15" r="9" fill="none" stroke="${L}" stroke-width="11"/><circle cx="-10" cy="15" r="9" fill="none" stroke="#f2a03d" stroke-width="5"/>
  <circle cx="10" cy="15" r="9" fill="none" stroke="${L}" stroke-width="11"/><circle cx="10" cy="15" r="9" fill="none" stroke="#f2a03d" stroke-width="5"/>`;
const comb = `<path d="M-8 -36H8V34H-8Z" fill="#6fc3b4" ${S} stroke-width="4"/><path d="M8 -28h12M8 -18h12M8 -8h12M8 2h12M8 12h12M8 22h12" ${S} stroke-width="4"/>`;
const brush = `<path d="M-4 0H4V36H-4Z" fill="#fff" ${S} stroke-width="4"/><path d="M-11 -4H11V4H-11Z" fill="#6fc3b4" ${S} stroke-width="4"/><path d="M-10 -4 L-8 -26 Q0 -32 8 -26 L10 -4Z" fill="#f07ba0" ${S} stroke-width="4"/>`;
const tube = `<path d="M-15 -26H15L11 24H-11Z" fill="#fff" ${S} stroke-width="4"/><path d="M-14 -10H14L12.500 8H-12.500Z" fill="#f07ba0"/><path d="M-7 24H7V34H-7Z" fill="${L}" ${S} stroke-width="3"/><path d="M-18 -26H18" ${S} stroke-width="6"/>`;
const phone = `<rect x="-17" y="-29" width="34" height="58" rx="6" fill="#5b6b7b" ${S} stroke-width="4"/><rect x="-11" y="-21" width="22" height="40" rx="2" fill="#fff"/><path d="M-6 0l5 6 9-12" fill="none" stroke="#35a56b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const onigiri = `<path d="M0 -24 Q7 -24 11 -16 L25 10 Q29 22 17 22 H-17 Q-29 22 -25 10 L-11 -16 Q-7 -24 0 -24Z" fill="#fff" ${S} stroke-width="4"/><path d="M-10 4H10V22H-10Z" fill="${L}"/>`;
const roller = c => `<rect x="-19" y="-11" width="38" height="22" rx="8" fill="${c}" ${S} stroke-width="4"/><path d="M-8 -9V9M0 -9V9M8 -9V9" stroke="${L}" stroke-width="2.500" opacity=".5"/>`;
const spark = (x, y, s, c = '#f7b733') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -14Q2 -2 14 0Q2 2 0 14Q-2 2 -14 0Q-2 -2 0 -14Z" fill="${c}"/>`;

// ---- 表情 ----
const face = (e, m) => {
  const eyes = {
    dot: `<ellipse cx="-19" cy="0" rx="5" ry="6.500" fill="${L}"/><ellipse cx="19" cy="0" rx="5" ry="6.500" fill="${L}"/><circle cx="-17.500" cy="-2.500" r="1.800" fill="#fff"/><circle cx="20.500" cy="-2.500" r="1.800" fill="#fff"/>`,
    smile: `<path d="M-27 2Q-19 -9 -11 2M11 2Q19 -9 27 2" fill="none" ${S}/>`,
    keen: `<path d="M-28 -13L-12 -8M28 -13L12 -8" ${S}/><ellipse cx="-18" cy="2" rx="5" ry="6" fill="${L}"/><ellipse cx="18" cy="2" rx="5" ry="6" fill="${L}"/>`,
    tired: `<path d="M-27 -1H-11M11 -1H27" ${S}/><path d="M-24 6Q-19 9 -14 6M14 6Q19 9 24 6" fill="none" stroke="#a99" stroke-width="2.500" stroke-linecap="round"/>`,
    star: [-19,19].map(x=>`<path transform="translate(${x} 0)" d="M0 -12L3.500 -4L12 -3L5.500 3L7.500 11L0 7L-7.500 11L-5.500 3L-12 -3L-3.500 -4Z" fill="#f7b733" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>`).join(''),
    down: `<path d="M-27 -2Q-19 7 -11 -2M11 -2Q19 7 27 -2" fill="none" ${S}/>`,
    wink: `<ellipse cx="-19" cy="0" rx="5" ry="6.500" fill="${L}"/><circle cx="-17.500" cy="-2.500" r="1.800" fill="#fff"/><path d="M11 2Q19 -8 27 2" fill="none" ${S}/>`,
    worry: `<path d="M-28 -9L-14 -14M28 -9L14 -14" ${S} stroke-width="4"/><ellipse cx="-19" cy="1" rx="5" ry="6" fill="${L}"/><ellipse cx="19" cy="1" rx="5" ry="6" fill="${L}"/>`,
    pain: `<path d="M-27 -7L-13 0L-27 7M27 -7L13 0L27 7" fill="none" ${S}/>`,
    cry: `<path d="M-27 -2Q-19 7 -11 -2M11 -2Q19 7 27 -2" fill="none" ${S}/><path d="M-20 6V22M20 6V22" stroke="#7cc4ea" stroke-width="8" stroke-linecap="round"/>`,
    none: '',
  }[e];
  const mouth = {
    w: `<path d="M-8 13Q-4 19 0 13Q4 19 8 13" fill="none" ${S} stroke-width="4"/>`,
    open: `<path d="M-9 12H9Q8 26 0 26Q-8 26 -9 12Z" fill="#d9566b" ${S} stroke-width="4"/>`,
    firm: `<path d="M-7 17Q0 12 7 17" fill="none" ${S} stroke-width="4"/>`,
    wavy: `<path d="M-11 17q4 -6 8 0t8 0t7 -1" fill="none" ${S} stroke-width="4"/>`,
  }[m];
  return `<ellipse cx="-32" cy="12" rx="8" ry="5" fill="#f9a8a0"/><ellipse cx="32" cy="12" rx="8" ry="5" fill="#f9a8a0"/>${eyes}${mouth}`;
};

// ---- 体（共通） ----
const limb = (d, c) => `<path d="${d}" fill="none" stroke="${L}" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`;
const body = (skin, shirt, apron, legs = 'M-17 104V117M17 104V117') => `
  ${limb(legs, skin)}
  <path d="M-30 34H30Q42 70 42 104Q0 114 -42 104Q-42 70 -30 34Z" fill="${shirt}" ${S}/>
  <path d="M-19 52H19L23 66Q34 72 36 101Q0 109 -36 101Q-34 72 -23 66Z" fill="${apron}" ${S} stroke-width="4"/>
  <path d="M-19 52L-22 36M19 52L22 36" ${S} stroke-width="4"/>
  <path d="M-15 78H15V92Q0 98 -15 92Z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" opacity=".85"/>`;
const arm = (side, d, skin, shirt) => limb(d, skin);

// ---- 羊「もこ店長」: 毛＝ヘアスタイルが毎回変わる ----
const puffs = [[-50,-8,20],[-57,-32,22],[-42,-56,24],[-15,-69,25],[16,-69,25],[43,-56,24],[57,-32,22],[50,-8,20]];
const sheep = (o) => {
  const wool = o.wool || '#fff6e6', tips = o.tips;
  const ring = puffs.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${L}" stroke="${L}" stroke-width="${W*2}"/>`).join('');
  const fill = puffs.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${wool}"/>`).join('');
  const dye = 'M8 -110Q20 -84 6 -66Q-4 -48 14 -30L10 0H110V-110Z'; // 染まった範囲
  const dyed = g => tips ? `<clipPath id="dye"><path d="${dye}"/></clipPath><g clip-path="url(#dye)">${g.replaceAll(wool, tips)}</g>` : '';
  const top = `${fill}<ellipse cx="0" cy="-34" rx="46" ry="34" fill="${wool}"/>`;
  const bangs = `<path d="M-43 -29Q-34 -12 -19 -22Q-1 -10 17 -22Q34 -12 43 -29L36 -48H-36Z" fill="${wool}"/>`;
  const curls = `<path d="M-60 -34q8 -10 14 0M-24 -76q9 -9 16 1M34 -62q9 -8 15 2M52 -24q7 -6 11 2" fill="none" stroke="${L}" stroke-width="3" stroke-linecap="round" opacity=".35"/>`;
  const ear = s => `<ellipse cx="${s*66}" cy="12" rx="20" ry="11" transform="rotate(${s*(o.droop||18)} ${s*66} 12)" fill="#f6d9c4" ${S}/>`;
  return `${o.behind||''}${body('#f6d9c4', '#fff', '#4d7c8a', o.legs)}<g transform="translate(0 ${o.headY||0}) rotate(${o.headRot||0})">${o.back||''}${ear(-1)}${ear(1)}${ring}${top}${dyed(top)}
    <ellipse cx="0" cy="0" rx="50" ry="43" fill="#fdeadb" ${S}/>
    ${bangs}${dyed(bangs)}
    <path d="M-43 -29Q-34 -12 -19 -22Q-1 -10 17 -22Q34 -12 43 -29" fill="none" stroke="${L}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    ${curls}<g transform="translate(0 ${6+(o.faceY||0)})">${face(o.eyes, o.mouth)}</g>
    ${o.mid||''}</g>${(o.arms||[]).map(d => limb(d, '#f6d9c4')).join('')}${o.front||''}`;
};

// ---- カニ「チョキ蔵」 ----
const crab = () => {
  const claw = s => `<g transform="translate(${s*82} -34) rotate(${s*18})"><path d="M0 26Q-24 16 -20 -10Q-16 -34 -3 -42L0 -8L3 -42Q16 -34 20 -10Q24 16 0 26Z" fill="#f0654a" ${S}/><path d="M-3 -40L0 -8L3 -40" fill="#fff" ${S} stroke-width="3"/></g>`;
  return `<path d="M-50 74l-22 18M-40 88l-14 24M50 74l22 18M40 88l14 24" stroke="${L}" stroke-width="17" stroke-linecap="round"/><path d="M-50 74l-22 18M-40 88l-14 24M50 74l22 18M40 88l14 24" stroke="#f0654a" stroke-width="8" stroke-linecap="round"/>
  ${limb('M-56 40Q-84 26 -82 -8','#f0654a')}${limb('M56 40Q84 26 82 -8','#f0654a')}${claw(-1)}${claw(1)}
  <path d="M-22 4V-22M22 4V-22" stroke="${L}" stroke-width="13" stroke-linecap="round"/>
  <ellipse cx="0" cy="48" rx="70" ry="52" fill="#f0654a" ${S}/><path d="M-56 66Q0 52 56 66Q44 100 0 100Q-44 100 -56 66Z" fill="#3b3b45" ${S} stroke-width="4"/>
  <circle cx="-22" cy="-22" r="14" fill="#fff" ${S}/><circle cx="22" cy="-22" r="14" fill="#fff" ${S}/><circle cx="-19" cy="-20" r="6" fill="${L}"/><circle cx="19" cy="-20" r="6" fill="${L}"/>
  <path d="M-10 30H10Q9 46 0 46Q-9 46 -10 30Z" fill="#fff" ${S} stroke-width="4"/><ellipse cx="-34" cy="34" rx="9" ry="5" fill="#ffb09c"/><ellipse cx="34" cy="34" rx="9" ry="5" fill="#ffb09c"/>`;
};

// ---- 黒猫「スミ先輩」 ----
const cat = () => `<path d="M38 96Q80 100 72 62" fill="none" stroke="#3a3a46" stroke-width="15" stroke-linecap="round"/>${body('#3a3a46','#efeae4','#a83e4e')}
  <path d="M-52 -14L-50 -66L-18 -44ZM52 -14L50 -66L18 -44Z" fill="#3a3a46" ${S}/><path d="M-44 -34L-43 -54L-28 -44ZM44 -34L43 -54L28 -44Z" fill="#f2a6a0"/>
  <ellipse cx="0" cy="-4" rx="60" ry="48" fill="#3a3a46" ${S}/>
  <path d="M-59 -8Q-56 -54 0 -54Q56 -54 59 -8Q46 -14 38 -30Q10 -14 -59 -8Z" fill="#c9b8e8" ${S}/>
  <path d="M-35 0H-9Q-10 14 -22 14Q-34 14 -35 0ZM35 0H9Q10 14 22 14Q34 14 35 0Z" fill="#ffe08a"/><ellipse cx="-21" cy="6" rx="4" ry="6" fill="#26262e"/><ellipse cx="21" cy="6" rx="4" ry="6" fill="#26262e"/>
  <path d="M-8 23Q-4 29 0 23Q4 29 8 23" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  ${limb('M-34 54Q-58 70 -66 46','#3a3a46')}${limb('M34 54Q50 78 26 80','#3a3a46')}${at(-70,24,-14,.9,scissors)}`;

// ---- 文字 ----
const text = (t, x, y, size, c, extra='') => {
  const a = `x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-family="Mochiy Pop One" ${extra}`;
  return `<text ${a} fill="#fff" stroke="#fff" stroke-width="13" stroke-linejoin="round">${t}</text><text ${a} fill="${c}">${t}</text>`;
};
// キャラ全体の白フチ（ダークモード対策）
const halo = g => `<g filter="url(#h)">${g}</g>`;
const svg = (inner, w=370, h=320, vb='0 0 370 320') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}"><defs><filter id="h" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="4"/><feGaussianBlur stdDeviation=".8"/><feComponentTransfer result="m"><feFuncA type="linear" slope="4" intercept="-1"/></feComponentTransfer><feFlood flood-color="#fff"/><feComposite in2="m" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${inner.replace(/stroke-width="[\d.]+" (stroke-linecap="round" stroke-linejoin="round") stroke-width/g, '$1 stroke-width')}</svg>`;

// ---- 小物（追加） ----
const box = (x, y, w, h, c, rx = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" ${S} stroke-width="4"/>`;
const heart = (x, y, s, c = '#f07b8f') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 12C-22 -3 -12 -17 0 -7C12 -17 22 -3 0 12Z" fill="${c}"/>`;
const sweat = (x, y, s = 1, rot = 0) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 -18Q18 4 0 11Q-18 4 0 -18Z" fill="#7cc4ea" ${S} stroke-width="3"/>`;
const glyph = (s, x, y, size, c) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-family="Mochiy Pop One" fill="${c}">${s}</text>`;
const door = box(-34,-72,68,146,'#b98256') + box(-24,-60,48,56,'#d3eef5') + `<circle cx="22" cy="16" r="5" fill="#f7b733" ${S} stroke-width="3"/>` + box(-29,-46,58,26,'#fff') + glyph('OPEN',0,-27,17,'#d9566b');
const umbrella = `<path d="M0 -30V54Q0 66 -12 62" fill="none" ${S}/><path d="M-50 -22Q-46 -68 0 -70Q46 -68 50 -22Q37 -32 25 -22Q12 -32 0 -22Q-12 -32 -25 -22Q-37 -32 -50 -22Z" fill="#7fb7e6" ${S}/><path d="M-25 -22Q-22 -56 0 -70Q22 -56 25 -22" fill="none" ${S} stroke-width="3"/>`;
const mirror = `<path d="M0 22V54" stroke="${L}" stroke-width="15" stroke-linecap="round"/><path d="M0 22V54" stroke="#f07ba0" stroke-width="7" stroke-linecap="round"/><rect x="-26" y="-34" width="52" height="60" rx="20" fill="#f07ba0" ${S}/><rect x="-17" y="-25" width="34" height="42" rx="13" fill="#d3eef5"/><path d="M-8 4L4 -9M0 8L9 -2" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
const cal = box(-31,-28,62,60,'#fff') + `<path d="M-29 -26H29V-12H-29Z" fill="#d9566b"/><path d="M-15 -35V-22M15 -35V-22" ${S}/>` + [-17,0,17].map(x => [0,16].map(y => `<rect x="${x-5}" y="${y-4}" width="10" height="9" rx="2" fill="${x===0&&y===16?'#f7b733':'#d8cdc6'}"/>`).join('')).join('');
const board = (inner) => box(-28,-34,56,70,'#c99463') + `<rect x="-21" y="-25" width="42" height="54" fill="#fff"/>` + box(-11,-40,22,12,'#cfd8df',4) + inner;
const memo = board(`<path d="M-14 -12H14M-14 0H14M-14 12H4" stroke="#a99" stroke-width="4" stroke-linecap="round"/>`);
const shift = board(['#f58fb0','#8fcfe0','#f7b733'].map((c,i)=>`<path d="M-15 ${-13+i*14}H${[2,12,-2][i]}" stroke="${c}" stroke-width="8"/><path d="M${[6,-12,4][i]} ${-13+i*14}H15" stroke="#e6ddd8" stroke-width="8"/>`).join(''));
const pencil = `<path d="M-5 -26H5V14L0 26L-5 14Z" fill="#f7b733" ${S} stroke-width="4"/>`;
const photo = `<rect x="-24" y="-40" width="48" height="80" rx="8" fill="#5b6b7b" ${S} stroke-width="4"/><rect x="-17" y="-30" width="34" height="58" rx="2" fill="#fde6ec"/><path d="M-13 20V-6Q-13 -22 0 -22Q13 -22 13 -6V20Z" fill="#a5643f"/><circle cy="-3" r="9" fill="#fdeadb"/><path d="M-9 -5Q0 -10 9 -5Q8 -14 0 -14Q-8 -14 -9 -5Z" fill="#a5643f"/>`;
const sun = `<path d="M0 -34V-27M0 27V34M-34 0H-27M27 0H34M-24 -24L-19 -19M24 -24L19 -19M-24 24L-19 19M24 24L19 19" stroke="#f2a03d" stroke-width="6" stroke-linecap="round"/><circle r="18" fill="#f7b733" ${S} stroke-width="4"/>`;
const broom = `<path d="M0 -84V38" stroke="${L}" stroke-width="13" stroke-linecap="round"/><path d="M0 -84V38" stroke="#c99463" stroke-width="5" stroke-linecap="round"/><path d="M-10 38H10L24 76H-24Z" fill="#f7d58a" ${S}/><path d="M-6 52L-9 72M6 52L9 72" ${S} stroke-width="3"/>`;
const bottle = box(-18,-18,36,50,'#8fcfe0',8) + `<path d="M0 -20V-32H-14" fill="none" ${S} stroke-width="6"/><path d="M-10 -4H10V16H-10Z" fill="#fff"/>`;
const mug = `<path d="M18 -8Q36 -8 34 6Q32 16 16 14" fill="none" ${S} stroke-width="6"/><path d="M-20 -16H20V12Q20 24 8 24H-8Q-20 24 -20 12Z" fill="#fff" ${S} stroke-width="4"/>${heart(0,4,.65)}<path d="M-8 -26q-6 -7 0 -14t0 -14M8 -26q-6 -7 0 -14t0 -14" fill="none" stroke="#b7a9a2" stroke-width="4" stroke-linecap="round"/>`;
const wig = `<path d="M-9 20H9V42H-9Z" fill="#f3d2ba" ${S} stroke-width="4"/>${box(-20,40,40,12,'#5b6b7b')}<path d="M-32 24Q-40 -40 0 -42Q40 -40 32 24Q20 30 14 22H-14Q-20 30 -32 24Z" fill="#8a5236" ${S}/><path d="M-19 -8Q0 -2 19 -8V4Q17 26 0 27Q-17 26 -19 4Z" fill="#f3d2ba" ${S} stroke-width="4"/><path d="M-12 7H-5M5 7H12M-3 17H3" ${S} stroke-width="3"/>`;
const clock = `<circle r="30" fill="#fff" ${S}/><path d="M0 -17V0L12 7" fill="none" ${S}/><path d="M0 -25V-23M0 23V25M-25 0H-23M23 0H25" ${S} stroke-width="4"/>`;
const aid = `<rect x="-11" y="-4.500" width="22" height="9" rx="4.500" fill="#e8a46c" stroke="${L}" stroke-width="2.500"/><rect x="-3.500" y="-4.500" width="7" height="9" fill="#fbe0c4"/>`;
const bolt = `<path d="M4 -24L-13 4H-2L-6 24L13 -6H2Z" fill="#f7d13d" ${S} stroke-width="4"/>`;
const confetti = [[-150,-70,'#f07b8f',20],[-122,-28,'#f7b733',60],[-160,0,'#6fc3b4',-30],[-138,40,'#8fcfe0',10],[150,-64,'#6fc3b4',40],[124,-20,'#f07b8f',-20],[162,-8,'#f7b733',70],[140,42,'#c9a0e0',15],[-108,-88,'#8fcfe0',0],[108,-90,'#f7b733',30]].map(([x,y,c,a])=>`<rect x="-6" y="-9" width="12" height="18" rx="2" fill="${c}" transform="translate(${x} ${y}) rotate(${a})"/>`).join('');
const speed = `<path d="M-150 -40H-104M-166 0H-112M-150 40H-90" stroke="#9fb4c4" stroke-width="7" stroke-linecap="round"/>`;
const tufts = (c, ...d) => d.map(x => `<path d="${x}" fill="${c}" ${S}/>`).join('');
const W0 = '#fff6e6';

// ---- 腕のポーズ ----
const A = {
  outL:'M-34 56Q-58 72 -70 50', upL:'M-34 56Q-62 66 -76 38', upR:'M34 56Q62 66 76 38', hipR:'M34 56Q58 74 46 88', hipL:'M-34 56Q-58 74 -46 88',
  skyL:'M-34 58Q-84 56 -96 -14', skyR:'M34 58Q84 56 96 -14', prayL:'M-34 60Q-36 88 -7 72', prayR:'M34 60Q36 88 7 72',
  downL:'M-34 58Q-46 84 -40 100', bellyR:'M34 58Q30 78 8 84', holdL:'M-34 60Q-48 86 -24 86', holdR:'M34 60Q48 86 24 86',
};
const RED='#d9566b', PINK='#c2447a', GREEN='#2f7f73', BLUE='#3f6fa3', ORANGE='#c8651b', PURPLE='#7a55a8';

// 1行／2行のレイアウト。o: x, y, s(拡大率), r(回転), bg(キャラの後ろ), fg(キャラの前)。座標はキャラ基準
const make = (lines, color, pose, o = {}) => {
  const two = lines.length === 2;
  const s = o.s || (two ? .88 : .97), x = o.x || 185, y = o.y || (two ? 110 : 122);
  const size = l => Math.min(two ? 44 : 50, 332 / [...l].length);
  const g = at(x, y, 0, s, (o.bg || '') + `<g transform="rotate(${o.r || 0} 0 60)">${sheep(pose)}</g>` + (o.fg || ''));
  return halo(g) + (two ? text(lines[0],185,259,size(lines[0]),color) + text(lines[1],185,304,size(lines[1]),color) : text(lines[0],185,296,size(lines[0]),color));
};

const list = [
  // お客様向け
  make(['ご予約','承りました！'],RED,{eyes:'smile',mouth:'open',arms:[A.outL,A.upR],front:at(84,14,10,1.05,phone)},{fg:spark(-122,-44,1.2)+spark(-146,4,.8)+spark(132,-50,1)}),
  make(['ご来店','お待ちしております'],RED,{eyes:'smile',mouth:'open',arms:['M-34 56Q-60 62 -78 44',A.hipR]},{x:215,bg:at(-128,26,0,1.15,door),fg:heart(112,-40,1.1)+heart(134,-4,.8)}),
  make(['お気をつけて','お越しください'],BLUE,{eyes:'dot',mouth:'open',arms:[A.skyL,A.upR]},{x:170,bg:at(92,-10,14,1.05,umbrella),fg:`<path d="M-122 -34q-10 14 -4 30M-138 -40q-14 22 -6 44" fill="none" stroke="#9fb4c4" stroke-width="5" stroke-linecap="round"/>`}),
  make(['本日はありがとう','ございました'],RED,{eyes:'down',mouth:'w',headY:36,faceY:9,arms:['M-36 70Q-66 80 -72 102','M36 70Q66 80 72 102']},{y:100,fg:heart(-118,-6,1.3)+heart(-142,40,.8)+heart(116,-14,1)+heart(138,30,1.3)}),
  make(['その後、髪の調子は','いかがですか？'],GREEN,{eyes:'dot',mouth:'w',headRot:7,arms:[A.upL,A.hipR],front:at(-96,-4,-10,1.05,mirror)},{fg:glyph('？',126,-8,60,'#6fc3b4')}),
  make(['そろそろカットの','時期です'],GREEN,{eyes:'none',mouth:'wavy',arms:[A.outL,A.hipR],
    back:tufts(W0,'M-70 -30Q-92 20 -76 62Q-62 74 -54 60Q-44 74 -36 58V-20Z','M70 -30Q92 20 76 62Q62 74 54 60Q44 74 36 58V-20Z'),
    mid:`<path d="M-44 -34Q-50 2 -38 12Q-28 18 -22 8Q-14 20 -2 10Q8 20 18 8Q28 18 38 10Q50 0 44 -34Q0 -52 -44 -34Z" fill="${W0}"/><path d="M-44 -28Q-50 2 -38 12Q-28 18 -22 8Q-14 20 -2 10Q8 20 18 8Q28 18 38 10Q50 0 44 -28" fill="none" ${S} stroke-width="4"/><path d="M-22 -8V4M0 -10V5M20 -8V4" ${S} stroke-width="3" opacity=".35"/>`},{fg:at(124,-10,24,1.1,scissors)}),
  make(['ご希望の日時を','教えてください'],BLUE,{eyes:'dot',mouth:'open',arms:[A.outL,A.upR],front:at(98,22,8,1.15,cal)},{x:172}),
  make(['確認して','ご連絡します'],BLUE,{eyes:'dot',mouth:'w',arms:[A.upL,A.bellyR],front:at(-92,30,-8,1.05,memo)+at(-46,62,-40,.9,pencil)},{x:200}),
  make(['その時間は','満席です…'],PURPLE,{eyes:'worry',mouth:'wavy',droop:42,arms:[A.prayL,A.prayR]},{fg:sweat(-100,-46,1.2,-20)+sweat(102,-46,1.2,20)+sweat(120,-10,.9,30)}),
  make(['遅れても','大丈夫ですよ'],GREEN,{eyes:'wink',mouth:'open',arms:[A.hipL,A.upR],front:`<path d="M75 36V12" stroke="${L}" stroke-width="18" stroke-linecap="round"/><path d="M75 38V12" stroke="#f6d9c4" stroke-width="9" stroke-linecap="round"/><circle cx="77" cy="38" r="13" fill="#f6d9c4"/>`},{fg:spark(116,-14,1.2)+spark(134,24,.8)}),
  make(['とっても','お似合いです！'],PINK,{eyes:'star',mouth:'open',arms:['M-34 60Q-62 62 -46 32','M34 60Q62 62 46 32']},{fg:heart(-112,-40,1.5)+heart(-134,10,1)+heart(112,-44,1)+heart(130,4,1.5)+spark(-92,-84,.9)+spark(96,-82,.9)}),
  make(['なりたい髪型の','写真をください'],PINK,{eyes:'smile',mouth:'w',arms:['M-34 60Q-10 88 44 66',A.upR],front:at(100,20,8,1.1,photo)},{x:168,fg:spark(140,-50,1)}),
  // スタッフ間
  make(['おはよう','ございます！'],ORANGE,{eyes:'dot',mouth:'open',arms:[A.hipL,'M34 58Q96 44 54 -10'],back:tufts(W0,'M-20 -84Q-20 -112 -48 -108Q-34 -100 -40 -76Z','M10 -86Q22 -114 46 -100Q32 -98 34 -74Z','M-62 -44Q-90 -58 -98 -38Q-84 -42 -64 -20Z')},{fg:at(-126,-36,0,1.05,sun)}),
  make(['お疲れさま','でした！'],ORANGE,{eyes:'smile',mouth:'open',arms:[A.upL,A.hipR],behind:''},{fg:at(-84,34,-6,1,broom)+`<g>${limb('M-76 44V40','#f6d9c4')}</g>`+spark(112,-40,1.3)+spark(132,6,.8)}),
  make(['カラー剤','発注お願いします'],PINK,{tips:'#f58fb0',eyes:'dot',mouth:'w',arms:['M-34 56Q-60 66 -76 40','M34 56Q58 70 74 48'],front:at(-84,16,-14,1.05,brush)+at(86,28,12,1.05,tube)}),
  make(['今、施術中です！'],GREEN,{eyes:'keen',mouth:'w',arms:[A.upL,A.upR],front:at(-84,14,-16,1.05,scissors)+at(86,12,14,.95,comb)}),
  make(['ヘルプ','お願いします！'],RED,{eyes:'worry',mouth:'open',arms:[A.skyL,A.skyR]},{fg:sweat(-124,-54,1.2,-30)+sweat(124,-54,1.2,30)+glyph('！',-142,20,54,RED)+glyph('！',142,20,54,RED)}),
  make(['すぐ行きます！'],ORANGE,{eyes:'keen',mouth:'open',legs:'M-14 100L-44 108M16 100L30 116',arms:['M-34 58Q-60 60 -70 82','M34 58Q60 70 72 44']},{x:205,r:9,s:.95,fg:speed+`<circle cx="-86" cy="106" r="11" fill="#e4dcd6"/><circle cx="-106" cy="100" r="8" fill="#e4dcd6"/>`}),
  make(['シャンプー','入ります'],BLUE,{eyes:'smile',mouth:'w',arms:[A.outL,A.upR],front:at(92,18,8,1.05,bottle),
    mid:[[-46,-44,17],[-24,-70,20],[6,-80,22],[34,-66,19],[52,-42,16],[-4,-52,20],[24,-44,15],[-30,-42,14]].map(([x,y,q])=>`<circle cx="${x}" cy="${y}" r="${q}" fill="#dff3fb" stroke="#7cc4ea" stroke-width="4"/><path d="M${x-q*.5} ${y-q*.2}q${q*.1} ${-q*.4} ${q*.5} ${-q*.4}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')},{fg:`<circle cx="-110" cy="-46" r="12" fill="#dff3fb" stroke="#7cc4ea" stroke-width="4"/><circle cx="-128" cy="-10" r="8" fill="#dff3fb" stroke="#7cc4ea" stroke-width="4"/><circle cx="106" cy="-62" r="9" fill="#dff3fb" stroke="#7cc4ea" stroke-width="4"/>`}),
  make(['休憩いただきます'],ORANGE,{eyes:'down',mouth:'w',arms:[A.holdL,A.holdR],front:at(0,76,0,1.05,mug)},{fg:glyph('♪',-116,-20,50,'#f2a03d')+glyph('♪',116,-44,40,'#f2a03d')}),
  make(['練習つきあって','ください'],PURPLE,{eyes:'dot',mouth:'open',arms:[A.hipL,'M34 58Q58 84 78 74']},{x:158,fg:at(108,30,6,1.1,wig)+limb('M78 75H90','#f6d9c4')}),
  make(['シフト確認','お願いします'],BLUE,{eyes:'dot',mouth:'w',arms:['M-34 60Q-56 82 -30 86','M34 60Q56 82 30 86'],front:at(0,80,0,.86,shift)+limb('M-30 88H-29','#f6d9c4')+limb('M30 88H29','#f6d9c4')},{fg:spark(-116,-20,1.2)+spark(116,-20,1.2)}),
  make(['了解です！'],GREEN,{eyes:'smile',mouth:'open',arms:['M-34 58Q-130 30 -88 -66Q-60 -112 -8 -112','M34 58Q130 30 88 -66Q60 -112 8 -112']},{s:.86,y:134}),
  make(['ちょっと','遅れます'],PURPLE,{eyes:'worry',mouth:'wavy',legs:'M-14 100L-40 110M16 100L30 116',arms:['M-34 58Q-60 60 -68 82','M34 58Q60 70 72 48']},{x:190,r:6,fg:at(124,-34,8,1.05,clock)+speed+sweat(-96,-74,1.1,-24)}),
  // あるある
  make(['お昼まだです…'],BLUE,{eyes:'tired',mouth:'wavy',droop:48,arms:[A.downL,A.bellyR],mid:at(-44,-54,-24,.9,roller('#f7b733'))+at(0,-74,0,.9,roller('#8fcfe0'))+at(44,-54,24,.9,roller('#f58fb0'))},{x:145,s:.93,
    fg:`<circle cx="96" cy="-22" r="6" fill="#fff" ${S} stroke-width="4"/><circle cx="110" cy="-42" r="9" fill="#fff" ${S} stroke-width="4"/><ellipse cx="164" cy="-62" rx="52" ry="42" fill="#fff" ${S}/>`+at(164,-62,0,1.05,onigiri)}),
  make(['手荒れが限界'],PURPLE,{eyes:'cry',mouth:'wavy',droop:40,arms:['M-34 58Q-74 72 -84 34','M34 58Q74 72 84 34'],front:`<circle cx="-85" cy="28" r="20" fill="#f3b3a4" ${S}/><circle cx="85" cy="28" r="20" fill="#f3b3a4" ${S}/>`+at(-88,22,-30,1,aid)+at(-80,36,20,1,aid)+at(88,22,30,1,aid)+at(80,36,-20,1,aid)+at(-62,60,40,.9,aid)+at(62,60,-40,.9,aid)}),
  make(['指名','いただきました！'],RED,{eyes:'star',mouth:'open',arms:[A.skyL,A.skyR]},{bg:confetti}),
  make(['予約パンパンです'],PURPLE,{eyes:'pain',mouth:'wavy',droop:40,arms:[]},{y:116,fg:[[-74,96,-10],[-26,102,6],[28,98,-5],[76,96,11],[-50,66,8],[52,66,-9],[0,74,-2]].map(([x,y,a],i)=>at(x,y,a,.92,box(-36,-20,72,44,'#fff')+`<path d="M-34 -18H34V-9H-34Z" fill="${['#d9566b','#6fc3b4','#f7b733'][i%3]}"/><path d="M-24 2H24M-24 13H10" stroke="#cbbfb8" stroke-width="4" stroke-linecap="round"/>`)).join('')+sweat(-104,-46,1.2,-20)+sweat(104,-46,1.2,20)}),
  make(['腰にきてます'],BLUE,{eyes:'pain',mouth:'wavy',droop:40,arms:['M-34 56Q-20 86 -8 102','M34 58Q66 66 46 88']},{r:-13,fg:at(98,76,12,1.05,bolt)+at(120,38,30,.75,bolt)+sweat(-126,-36,1.1,-30)}),
  make(['コンテスト','出ます！'],PURPLE,{wool:'#c9a0e0',eyes:'keen',mouth:'open',arms:[A.upL,A.hipR],front:at(-84,14,-16,1.05,scissors),
    back:tufts('#c9a0e0','M-52 -70Q-70 -112 -34 -118Q-40 -152 -4 -150Q10 -172 28 -148Q56 -146 44 -116Q70 -104 52 -70Z')+`<path d="M-30 -112Q0 -96 40 -114M-14 -140Q6 -128 30 -140" fill="none" ${S} stroke-width="3" opacity=".45"/>`,
    mid:heart(36,-60,1.4,'#e8486a')+`<circle cx="-30" cy="-84" r="7" fill="#f7d13d" ${S} stroke-width="3"/><circle cx="6" cy="-108" r="7" fill="#f7d13d" ${S} stroke-width="3"/><circle cx="26" cy="-134" r="6" fill="#f7d13d" ${S} stroke-width="3"/>`},{s:.7,y:132,fg:spark(130,-90,1.6)+spark(156,-30,1)+spark(-134,-100,1.3)}),
  make(['明日は定休日！'],ORANGE,{eyes:'down',mouth:'w',arms:[]},{y:122,bg:box(-104,-46,208,96,'#fff',26),
    fg:`<path d="M-118 48Q0 24 118 48V112Q118 122 108 122H-108Q-118 122 -118 112Z" fill="#8fb6e0" ${S}/><path d="M-118 48Q0 24 118 48V64Q0 40 -118 64Z" fill="#fff" ${S} stroke-width="4"/>`+[[-80,88],[-28,78],[28,78],[80,88],[-54,106],[0,102],[54,106]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#fff" opacity=".8"/>`).join('')+limb('M-26 52V56','#f6d9c4')+limb('M26 52V56','#f6d9c4')+`<path d="M136 -78A24 24 0 1 0 156 -44A20 20 0 0 1 136 -78Z" fill="#f7d13d" ${S} stroke-width="4"/>`+glyph('z',-120,-56,34,BLUE)+glyph('z',-142,-80,24,BLUE)}),
  make(['自分の髪は','後回し…'],GREEN,{ eyes:'tired',mouth:'w',arms:[A.downL,A.upR],front:at(84,14,14,.95,comb),
    back:tufts(W0,'M-60 -46L-100 -66L-64 -16Z','M-46 -70L-70 -108L-20 -84Z','M-8 -86L4 -122L26 -82Z','M34 -78L74 -102L58 -50Z','M64 -40L104 -44L66 -8Z','M-62 -14L-98 -8L-54 12Z'),
    mid:`<path d="M-20 -80q-14 -14 -4 -30M44 -74q20 -8 18 -26" fill="none" ${S} stroke-width="4"/>`},{y:122,s:.8}),
];
const stickers = Object.fromEntries(list.map((g, i) => [String(i + 1).padStart(2, '0'), g]));
// 外枠との余白10pxを確保
for (const k in stickers) stickers[k] = `<g transform="translate(185 160) scale(.96) translate(-185 -160)">${stickers[k]}</g>`;

const css = process.env.FONT_CSS;
if (!css || !require('fs').existsSync(css)) throw new Error('FONT_CSS を指定してください');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: 1 });
  const fs = require('fs'), tmp = path.join(require('os').tmpdir(), 'sticker-build.html');
  const show = async (html, w, h, out, clear, dpr = 1) => {
    const q = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
    fs.writeFileSync(tmp, `<meta charset=utf-8><link rel=stylesheet href="file://${css}"><style>*{margin:0;box-sizing:border-box}svg{display:block}body{font-family:"Mochiy Pop One"}</style>${html}`);
    await q.goto('file://' + tmp); await q.evaluate(() => document.fonts.ready);
    await q.screenshot({ path: path.join(__dirname, out), omitBackground: clear }); await q.close();
  };
  for (const [k, v] of Object.entries(stickers).sort()) await show(svg(v), 370, 320, `package/${k}.png`, true);
  const hero = sheep({ eyes: 'dot', mouth: 'open', arms: [A.upL, A.hipR], front: at(-84,14,-16,1.05,scissors) });
  await show(svg(halo(at(127,110,0,.87, hero)), 240, 240, '0 0 240 240'), 240, 240, 'package/main.png', true);
  await show(svg(halo(at(48,42,0,.32, sheep({ eyes:'dot', mouth:'w' }).replace(/^[\s\S]*?(?=<g transform="translate\(0 0\) rotate)/, ''))), 96, 74, '0 0 96 74'), 96, 74, 'package/tab.png', true);
  const grid = (bg) => `<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:14px;background:${bg};padding:24px">${Object.keys(stickers).sort().map(k => stickers[k]).map(v => svg(v, 222, 192)).join('')}</div>`;
  await show(grid('#8cabd9'), 1450, 1282, 'preview-light.png', false, 1);
  await show(grid('#1d1f24'), 1450, 1282, 'preview-dark.png', false, 1);
  await b.close();
})();
