// もこ店長の部品集（体・表情・小物・レイアウト）。セット側は sets/NN.js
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
  const fill = puffs.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${(o.puffC && o.puffC[i]) || wool}"/>`).join('');
  const dye = 'M8 -110Q20 -84 6 -66Q-4 -48 14 -30L10 0H110V-110Z'; // 染まった範囲
  const dyed = g => tips ? `<clipPath id="dye"><path d="${dye}"/></clipPath><g clip-path="url(#dye)">${g.replaceAll(wool, tips)}</g>` : '';
  const top = `${fill}<ellipse cx="0" cy="-34" rx="46" ry="34" fill="${wool}"/>` + (o.paint ? `<clipPath id="hair">${puffs.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}"/>`).join('')}<ellipse cx="0" cy="-34" rx="46" ry="34"/></clipPath><g clip-path="url(#hair)">${o.paint}</g>` : '');
  const bangs = `<path d="M-43 -29Q-34 -12 -19 -22Q-1 -10 17 -22Q34 -12 43 -29L36 -48H-36Z" fill="${o.bangsC || wool}"/>`;
  const curls = `<path d="M-60 -34q8 -10 14 0M-24 -76q9 -9 16 1M34 -62q9 -8 15 2M52 -24q7 -6 11 2" fill="none" stroke="${L}" stroke-width="3" stroke-linecap="round" opacity=".35"/>`;
  const ear = s => `<ellipse cx="${s*66}" cy="12" rx="20" ry="11" transform="rotate(${s*(o.droop||18)} ${s*66} 12)" fill="#f6d9c4" ${S}/>`;
  return `${o.behind||''}${body('#f6d9c4', '#fff', '#4d7c8a', o.legs)}${o.wear||''}<g transform="translate(0 ${o.headY||0}) rotate(${o.headRot||0})">${o.back||''}${ear(-1)}${ear(1)}${ring}${top}${dyed(top)}
    <ellipse cx="0" cy="0" rx="50" ry="43" fill="#fdeadb" ${S}/>
    ${bangs}${dyed(bangs)}
    <path d="M-43 -29Q-34 -12 -19 -22Q-1 -10 17 -22Q34 -12 43 -29" fill="none" stroke="${L}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    ${curls}<g transform="translate(0 ${6+(o.faceY||0)})">${face(o.eyes, o.mouth)}</g>
    ${o.mid||''}</g>${(o.arms||[]).map(d => limb(d, o.armC || '#f6d9c4')).join('')}${o.front||''}`;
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

// ---- 小物（第2弾: 年始・冬） ----
const flake = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#7fb7e6" stroke-width="4" stroke-linecap="round"><path d="M0 -13V13M-11 -6.500L11 6.500M-11 6.500L11 -6.500"/></g>`;
const mikan = `<circle r="13" fill="#f59a2f" ${S} stroke-width="4"/><path d="M0 -13Q8 -24 17 -17Q10 -10 0 -13Z" fill="#5aa469" ${S} stroke-width="3"/>`;
const kagami = `<ellipse cy="26" rx="38" ry="17" fill="#fff" ${S} stroke-width="4"/><ellipse cy="4" rx="27" ry="14" fill="#fff" ${S} stroke-width="4"/>${at(0,-20,0,1,mikan)}`;
const flower2 = `<circle cy="26" r="9" fill="#d9566b" ${S} stroke-width="3.500"/><circle cy="26" r="3" fill="#f7d13d"/>`;
const pines = `<path d="M-20 8L-46 -14M-20 8L-48 0M-20 8L-38 -26M20 8L46 -14M20 8L48 0M20 8L38 -26" stroke="${L}" stroke-width="10" stroke-linecap="round"/><path d="M-20 8L-46 -14M-20 8L-48 0M-20 8L-38 -26M20 8L46 -14M20 8L48 0M20 8L38 -26" stroke="#3f8f5a" stroke-width="5" stroke-linecap="round"/>`;
const kadomatsu = pines + [[-17,-42],[17,-34],[0,-64]].map(([x,y])=>`<path d="M${x-10} 20V${y+6}L${x+10} ${y-10}V20Z" fill="#7cc07a" ${S} stroke-width="4"/><ellipse cx="${x}" cy="${y+2}" rx="12.500" ry="7" transform="rotate(-39 ${x} ${y+2})" fill="#fbf0c4" ${S} stroke-width="3.500"/><path d="M${x-10} ${y+30}H${x+10}" stroke="${L}" stroke-width="3"/>`).join('') + `<path d="M-30 8H30V46H-30Z" fill="#e3c07c" ${S} stroke-width="4"/><path d="M-20 10V44M-10 10V44M0 10V44M10 10V44M20 10V44" stroke="#b98d4c" stroke-width="2.500"/><path d="M-30 26H30" stroke="${L}" stroke-width="13"/><path d="M-29 26H29" stroke="#fff" stroke-width="7"/>${flower2}`;
const sensu = `<path d="M0 34L-46 -12Q0 -56 46 -12Z" fill="#fff" ${S} stroke-width="4"/><path d="M-33 -1Q0 -32 33 -1L46 -12Q0 -56 -46 -12Z" fill="#d9566b" ${S} stroke-width="4"/><path d="M0 34L-23 -29M0 34V-34M0 34L23 -29" ${S} stroke-width="2.500" opacity=".6"/><circle cy="32" r="5" fill="#f7b733" ${S} stroke-width="3"/>`;
const lucky = `<path d="M-14 -34Q0 -52 14 -34" fill="none" ${S}/><path d="M-32 -34H32V38H-32Z" fill="#d9566b" ${S}/><circle cy="4" r="21" fill="#fff"/>${glyph('福',0,14,28,'#d9566b')}`;
const horn = `<path d="M-14 -9L26 -30V30L-14 9Z" fill="#f7b733" ${S}/><rect x="-26" y="-10" width="14" height="20" rx="4" fill="#fff" ${S} stroke-width="4"/><path d="M38 -18L50 -26M40 0H56M38 18L50 26" stroke="#f2a03d" stroke-width="6" stroke-linecap="round"/>`;
const flower = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<circle cx="0" cy="-10" r="8.500" transform="rotate(${a})" fill="${c}" ${S} stroke-width="3.500"/>`).join('')}<circle r="8" fill="${c}"/><circle r="5" fill="#f7d13d"/></g>`;
const mist = `<path d="M-14 0q-9 -10 0 -20t0 -20M6 0q-9 -12 0 -24t0 -24M24 0q-9 -10 0 -20t0 -20" fill="none" stroke="#8fc9e6" stroke-width="7" stroke-linecap="round"/>`;
const humid = at(-4,-34,0,.9,mist) + `<path d="M-14 -26H14Q32 -10 32 14V32Q32 38 26 38H-26Q-32 38 -32 32V14Q-32 -10 -14 -26Z" fill="#fff" ${S}/><path d="M-29 14H29V32H-29Z" fill="#a9dbee"/><circle cy="0" r="6" fill="#6fc3b4"/>`;
const snowman = `<circle cy="32" r="31" fill="#fff" ${S}/><circle cy="-14" r="23" fill="#fff" ${S}/><path d="M-18 -34L-12 -60H16L20 -32Z" fill="#d9566b" ${S} stroke-width="4"/><circle cx="-8" cy="-17" r="3.500" fill="${L}"/><circle cx="9" cy="-17" r="3.500" fill="${L}"/><path d="M0 -11L16 -6L0 -4Z" fill="#f2a03d" ${S} stroke-width="2.500"/><circle cy="24" r="4" fill="${L}"/><circle cy="40" r="4" fill="${L}"/>`;
const scarf = c => `<path d="M22 50L34 98L56 90L42 46Z" fill="${c}" ${S} stroke-width="4"/><path d="M-44 34Q0 58 44 34Q54 46 44 56Q0 78 -44 56Q-54 46 -44 34Z" fill="${c}" ${S} stroke-width="4"/><path d="M-22 46L-24 64M4 50V68M32 80L50 74" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
const train = `<rect x="-46" y="-44" width="92" height="84" rx="14" fill="#8fcfe0" ${S}/><rect x="-34" y="-30" width="68" height="32" rx="5" fill="#fff" ${S} stroke-width="4"/><path d="M0 -30V2" ${S} stroke-width="4"/><circle cx="-28" cy="20" r="6" fill="#f7d13d" ${S} stroke-width="3"/><circle cx="28" cy="20" r="6" fill="#f7d13d" ${S} stroke-width="3"/><path d="M-50 -40Q-44 -60 -24 -56Q0 -70 24 -56Q46 -60 50 -40Q32 -34 22 -42Q8 -34 -6 -42Q-24 -32 -50 -40Z" fill="#fff" ${S} stroke-width="4"/>`;
const heater = `<rect x="-36" y="-34" width="72" height="66" rx="8" fill="#fff" ${S}/><rect x="-26" y="-22" width="52" height="38" rx="4" fill="#5b4a46"/><path d="M-22 -12H22M-22 -2H22M-22 8H22" stroke="#ff8a4c" stroke-width="6" stroke-linecap="round"/><path d="M-26 34V42M26 34V42" ${S} stroke-width="7"/>`;
const kotatsu = `<path d="M-100 62H100L132 118Q0 130 -132 118Z" fill="#d9566b" ${S}/><path d="M-72 66L-92 119M-36 66L-46 122M0 66V124M36 66L46 122M72 66L92 119" stroke="#f3a9a9" stroke-width="7"/><rect x="-108" y="50" width="216" height="16" rx="6" fill="#c99463" ${S}/>`;
const shiver = `<path d="M-100 -30l-10 12l10 12l-10 12l10 12M100 -30l10 12l-10 12l10 12l-10 12M-122 -16l-8 10l8 10l-8 10M122 -16l8 10l-8 10l8 10" fill="none" stroke="#7fb7e6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
const shuttle = [[-124,-60,1],[-104,10,.7],[118,-70,.8],[134,-14,1.1],[-142,-14,.8]].map(a=>flake(...a)).join('');

// ---- 小物（第3弾: アシスタント） ----
const cert = `<rect x="-44" y="-32" width="88" height="64" rx="4" fill="#fffbe9" ${S}/><rect x="-36" y="-24" width="72" height="48" fill="none" stroke="#e0b64a" stroke-width="3"/>${glyph('合格',0,7,26,'#d9566b')}<path d="M-22 17H12" stroke="#cbbfb8" stroke-width="3" stroke-linecap="round"/>`;
const hachimaki = `<path d="M50 -28L84 -44L78 -26L88 -10Z" fill="#fff" ${S} stroke-width="4"/><path d="M-52 -34Q0 -14 52 -34V-18Q0 2 -52 -18Z" fill="#fff" ${S} stroke-width="4"/><circle cy="-16" r="6.500" fill="#d9566b"/>`;
const flame = `<path d="M0 -40Q6 -20 22 -8Q32 24 0 34Q-32 24 -22 -6Q-14 -10 -12 -20Q-2 -22 0 -40Z" fill="#f2803a" ${S} stroke-width="4"/><path d="M0 -6Q14 8 8 22Q0 30 -8 22Q-14 10 0 -6Z" fill="#f7d13d"/>`;
const sign = (a, b) => `<path d="M0 20V74" stroke="${L}" stroke-width="13" stroke-linecap="round"/><path d="M0 20V74" stroke="#c99463" stroke-width="5" stroke-linecap="round"/><rect x="-42" y="-36" width="84" height="60" rx="6" fill="#fff" ${S}/>${glyph(a,0,-9,23,'#d9566b')}${glyph(b,0,16,21,'#d9566b')}`;
const dryer = `<path d="M-2 10L4 50H22L20 8Z" fill="#f07ba0" ${S}/><path d="M-34 -18L-12 -22H16Q36 -20 36 -2Q36 16 16 18H-12L-34 14Z" fill="#f58fb0" ${S}/><path d="M-34 -20V16" ${S} stroke-width="8"/><circle cx="16" cy="-2" r="8" fill="#fff" ${S} stroke-width="3.500"/>`;
const wind = `<path d="M0 -16Q-22 -26 -40 -14M2 0Q-24 -8 -50 2M0 16Q-20 10 -40 20" fill="none" stroke="#8fc9e6" stroke-width="6" stroke-linecap="round"/>`;
const stopwatch = `<path d="M0 -34V-44M-9 -46H9M24 -26L31 -33" ${S} stroke-width="7"/><circle r="33" fill="#f7b733" ${S}/><circle r="23" fill="#fff" ${S} stroke-width="3.500"/><path d="M0 0V-15M0 0L10 5" fill="none" stroke="#d9566b" stroke-width="5" stroke-linecap="round"/>`;
const wall = `<path d="M-36 -108H36V122H-36Z" fill="#e9d9c6" ${S}/><path d="M-36 -62H36M-36 -16H36M-36 30H36M-36 76H36M0 -108V-62M-16 -62V-16M14 -16V30M-10 30V76M12 76V122" stroke="#c9b299" stroke-width="4"/>`;
const note = `<path d="M-34 -24H34V26H-34Z" fill="#fff" ${S} stroke-width="4"/><path d="M-34 -24H34V-10H-34Z" fill="#6fc3b4"/><path d="M-22 -30V-18M-8 -30V-18M8 -30V-18M22 -30V-18" ${S} stroke-width="4"/><path d="M-22 2H20M-22 13H6" stroke="#a99" stroke-width="4" stroke-linecap="round"/>`;
const bouquet = `<path d="M-28 -2L0 54L28 -2Z" fill="#fff" ${S} stroke-width="4"/>${flower(-22,-14,1.1,'#f58fb0')}${flower(22,-14,1.1,'#f7b1c6')}${flower(0,-28,1.1,'#fff')}${flower(0,-2,1.1,'#d9566b')}<path d="M-10 30H10" stroke="#d9566b" stroke-width="8" stroke-linecap="round"/>`;
const key = `<path d="M0 0V56M0 36H16M0 52H20" stroke="${L}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><circle cy="-16" r="19" fill="none" stroke="${L}" stroke-width="20"/><path d="M0 0V56M0 36H16M0 52H20" stroke="#f7b733" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cy="-16" r="19" fill="none" stroke="#f7b733" stroke-width="11"/>`;
const towels = ['#8fcfe0','#fff','#f7b1c6','#fff','#bfe3c6'].map((c, i) => `<rect x="${-42+(i%2)*3}" y="${32-i*19}" width="84" height="19" rx="9" fill="${c}" ${S} stroke-width="4"/>`).join('');
const rods = [[-16,-26,-20,'#f7b733'],[8,-32,4,'#8fcfe0'],[24,-16,40,'#f58fb0'],[-26,-6,-60,'#8fcfe0']].map(([x,y,r,c]) => at(x,y,r,.62,roller(c))).join('');
const night = `<rect x="-36" y="-36" width="72" height="72" rx="6" fill="#33456b" ${S}/><path d="M6 -22A17 17 0 1 0 22 6A14 14 0 0 1 6 -22Z" fill="#f7d13d"/><circle cx="-22" cy="-20" r="2.500" fill="#fff"/><circle cx="-18" cy="20" r="2.500" fill="#fff"/><path d="M0 -36V36M-36 0H36" ${S} stroke-width="4"/>`;

// ---- 小物（第4弾: カラー） ----
const bowl = c => `<path d="M-32 -18L-24 24Q-22 32 -14 32H14Q22 32 24 24L32 -18Z" fill="#f2a03d" ${S}/><path d="M-26 2H26" stroke="#fff" stroke-width="4" opacity=".7"/><ellipse cy="-18" rx="33" ry="12" fill="${c}" ${S} stroke-width="4"/><path d="M-12 -20Q-4 -28 4 -20T18 -20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
const dyeBrush = c => brush.replace('#f07ba0', c);
const foils = [[-40,-50,-28],[-14,-66,-8],[14,-66,8],[40,-50,28]].map(([x,y,r]) => at(x,y,r,1,`<rect x="-11" y="-20" width="22" height="42" rx="3" fill="#d5dde4" ${S} stroke-width="4"/><path d="M-11 -9H11M-4 0V14M4 -2V16" stroke="#9fb0bd" stroke-width="3"/>`)).join('');
const timer = n => `<rect x="-34" y="-28" width="68" height="58" rx="12" fill="#f58fb0" ${S}/><rect x="-25" y="-19" width="50" height="27" rx="4" fill="#e9f5ec" ${S} stroke-width="3.500"/>${glyph(n,0,3,21,'#4a3530')}<circle cx="-12" cy="19" r="4.500" fill="#fff"/><circle cx="12" cy="19" r="4.500" fill="#fff"/>`;
const chart = `<rect x="-36" y="-46" width="72" height="92" rx="6" fill="#fff" ${S}/>` + ['#f3dfb0','#c98a4b','#8a5236','#f58fb0','#d9566b','#a98bd6','#8fb6e0','#6fc3b4','#9aa5ad'].map((c,i)=>`<rect x="${-28+(i%3)*20}" y="${-36+Math.floor(i/3)*26}" width="16" height="21" rx="5" fill="${c}"/>`).join('');
const arrow = c => `<path d="M0 -38L28 -4H12V36H-12V-4H-28Z" fill="${c}" ${S}/>`;
const colorShampoo = bottle.replace('#8fcfe0', '#a98bd6') + `<circle cy="6" r="6" fill="#a98bd6"/>`;
const again = `<path d="M26 -10A28 28 0 1 0 28 8" fill="none" stroke="${L}" stroke-width="17" stroke-linecap="round"/><path d="M26 -10A28 28 0 1 0 28 8" fill="none" stroke="#6fc3b4" stroke-width="8" stroke-linecap="round"/><path d="M12 -12H36V-36Z" fill="#6fc3b4" ${S} stroke-width="4"/>`;
const splat = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -12Q8 -14 10 -5Q18 -2 11 5Q12 14 2 11Q-6 17 -9 8Q-18 5 -11 -3Q-11 -13 0 -12Z" fill="${c}"/>`;

// ---- 小物（第5弾: 美容学生） ----
const pompom = c => `<path d="${Array.from({length:14},(_,i)=>{const a=i*Math.PI/7,b=a+Math.PI/14;return `${i?'L':'M'}${(Math.cos(a)*31).toFixed(1)} ${(Math.sin(a)*31).toFixed(1)}L${(Math.cos(b)*20).toFixed(1)} ${(Math.sin(b)*20).toFixed(1)}`}).join('')}Z" fill="${c}" ${S}/><path d="M-10 -6L0 0L-6 12M12 -8L0 0L12 9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
const petal = (x, y, r, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 12Q-13 0 -6 -11L0 -6L6 -11Q13 0 0 12Z" fill="#f9b4c8" stroke="#e57f9f" stroke-width="2.500" stroke-linejoin="round"/>`;
const petals = [[-130,-72,20,1.1],[-106,-24,-30,.9],[-142,-8,60,1],[-120,40,10,.8],[128,-76,-20,.9],[108,-34,40,1.1],[142,-22,-50,.9],[122,36,15,1]].map(a => petal(...a)).join('');
const books = [['#d9566b',0],['#6fc3b4',5],['#f7b733',-4],['#8fb6e0',3]].map(([c, d], i) => `<rect x="${-38+d}" y="${26-i*20}" width="76" height="20" rx="3" fill="${c}" ${S} stroke-width="4"/><path d="M${24+d} ${30-i*20}V${42-i*20}" stroke="#fff" stroke-width="6"/>`).join('');
const toast = `<path d="M-19 -14Q-28 -28 -12 -30H12Q28 -28 19 -14V16H-19Z" fill="#c98a4b" ${S} stroke-width="4"/><path d="M-12 -14Q-17 -23 -8 -24H8Q17 -23 12 -14V9H-12Z" fill="#fbe3b0"/>`;
const jacket = `<path d="M-30 34H30Q42 70 42 104Q0 114 -42 104Q-42 70 -30 34Z" fill="#3d4a63" ${S}/><path d="M-17 36L0 74L17 36Z" fill="#fff" ${S} stroke-width="4"/><path d="M-5 46H5L7 66L0 76L-7 66Z" fill="#d9566b" ${S} stroke-width="3"/><path d="M0 78V106" ${S} stroke-width="4"/>`;
const briefcase = `<path d="M-12 -22V-32H12V-22" fill="none" ${S} stroke-width="6"/><rect x="-34" y="-22" width="68" height="48" rx="6" fill="#8a5a3c" ${S}/><path d="M-34 0H34" ${S} stroke-width="4"/><rect x="-7" y="-6" width="14" height="12" rx="2" fill="#f7d13d" ${S} stroke-width="3"/>`;
const pin = `<path d="M0 42Q-32 4 -30 -14A30 30 0 1 1 30 -14Q32 4 0 42Z" fill="#d9566b" ${S}/><circle cy="-14" r="19" fill="#fff"/>${at(0,-9,0,.42,scissors)}`;
const offer = `<rect x="-42" y="-28" width="84" height="58" rx="4" fill="#fff" ${S}/><path d="M-42 -26L0 8L42 -26" fill="#fff3d6" ${S} stroke-width="4"/><circle cy="10" r="17" fill="#d9566b" ${S} stroke-width="3.500"/><path d="M-7 10l5 6 10 -12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const toolcase = `<path d="M-15 -26V-38H15V-26" fill="none" ${S} stroke-width="7"/><rect x="-44" y="-26" width="88" height="56" rx="8" fill="#f58fb0" ${S}/><path d="M-44 -4H44" ${S} stroke-width="4"/><rect x="-26" y="-10" width="12" height="13" rx="2" fill="#fff" ${S} stroke-width="3"/><rect x="14" y="-10" width="12" height="13" rx="2" fill="#fff" ${S} stroke-width="3"/>`;
const emptyBag = `<path d="M-17 -18V-38Q-17 -52 0 -52Q17 -52 17 -38V-18" fill="none" stroke="${L}" stroke-width="13" stroke-linecap="round"/><path d="M-17 -18V-38Q-17 -52 0 -52Q17 -52 17 -38V-18" fill="none" stroke="#f7d58a" stroke-width="5" stroke-linecap="round"/><path d="M-34 -20H34L37 38Q0 44 -37 38Z" fill="#f7d58a" ${S}/><path d="M-26 -11H26" stroke="#c99463" stroke-width="3" stroke-dasharray="6 6"/>${at(0,12,0,.5,scissors)}`;
const curry = `<ellipse cy="14" rx="54" ry="15" fill="#c99463" ${S}/><ellipse cy="4" rx="42" ry="15" fill="#fff" ${S} stroke-width="4"/><path d="M-4 -8Q34 -8 32 4Q24 14 -2 13Z" fill="#b9733a"/><ellipse cx="-14" cy="-2" rx="19" ry="12" fill="#fffdf5" ${S} stroke-width="3"/><circle cx="14" cy="2" r="4.500" fill="#f2803a"/><circle cx="23" cy="6" r="3.500" fill="#f2803a"/><path d="M-10 -26q-7 -8 0 -16t0 -16M14 -26q-7 -8 0 -16t0 -16" fill="none" stroke="#b7a9a2" stroke-width="5" stroke-linecap="round"/>`;
const diploma = `<rect x="-44" y="-13" width="88" height="26" rx="10" fill="#3f6fa3" ${S}/><path d="M-14 -13V13M14 -13V13" stroke="#f7d13d" stroke-width="6"/>`;
const dusk = `<path d="M-64 20A64 64 0 0 1 64 20Z" fill="#f9b36b" ${S}/><path d="M-28 20A28 28 0 0 1 28 20Z" fill="#f2803a"/><path d="M-50 2H-36M36 2H50" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;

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


module.exports = { RED, pompom, petal, petals, books, toast, jacket, briefcase, pin, offer, toolcase, emptyBag, curry, diploma, dusk, bowl, dyeBrush, foils, timer, chart, arrow, colorShampoo, again, splat, cert, hachimaki, flame, sign, dryer, wind, stopwatch, wall, note, bouquet, key, towels, rods, night, flake, mikan, kagami, pines, kadomatsu, sensu, lucky, horn, flower, mist, humid, snowman, scarf, train, heater, kotatsu, shiver, shuttle, A, BLUE, GREEN, L, ORANGE, PINK, PURPLE, S, W, W0, aid, arm, at, board, body, bolt, bottle, box, broom, brush, cal, cat, clock, comb, confetti, crab, door, face, glyph, halo, heart, limb, make, memo, mirror, mug, onigiri, pencil, phone, photo, puffs, roller, scissors, sheep, shift, spark, speed, sun, svg, sweat, text, tube, tufts, umbrella, wig };
