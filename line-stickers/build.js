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
const body = (skin, shirt, apron) => `
  <path d="M-17 104V117M17 104V117" stroke="${L}" stroke-width="25" stroke-linecap="round"/><path d="M-17 104V117M17 104V117" stroke="${skin}" stroke-width="15" stroke-linecap="round"/>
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
  return `${o.behind||''}${body('#f6d9c4', '#fff', '#4d7c8a')}${ear(-1)}${ear(1)}${ring}${top}${dyed(top)}
    <ellipse cx="0" cy="0" rx="50" ry="43" fill="#fdeadb" ${S}/>
    ${bangs}${dyed(bangs)}
    <path d="M-43 -29Q-34 -12 -19 -22Q-1 -10 17 -22Q34 -12 43 -29" fill="none" stroke="${L}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    ${curls}<g transform="translate(0 6)">${face(o.eyes, o.mouth)}</g>
    ${o.mid||''}${(o.arms||[]).map(d => limb(d, '#f6d9c4')).join('')}${o.front||''}`;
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
const svg = (inner, w=370, h=320, vb='0 0 370 320') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}"><defs><filter id="h" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="4"/><feGaussianBlur stdDeviation=".8"/><feComponentTransfer result="m"><feFuncA type="linear" slope="4" intercept="-1"/></feComponentTransfer><feFlood flood-color="#fff"/><feComposite in2="m" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${inner}</svg>`;

const stickers = {
  '01': halo(at(185,112,0,.9, sheep({ eyes:'smile', mouth:'open', arms:['M-34 56Q-58 72 -70 50','M34 56Q58 66 66 40'], front: at(76,22,10,.95,phone) }))
        + spark(70,70,1.1)+spark(48,112,.7)+spark(308,82,.9)) + text('ご予約',185,258,44,'#d9566b') + text('承りました！',185,302,42,'#d9566b'),
  '02': halo(at(185,118,0,.9, sheep({ tips:'#f58fb0', eyes:'dot', mouth:'w', arms:['M-34 56Q-60 66 -76 40','M34 56Q58 70 74 48'], front: at(-84,16,-14,1.05,brush)+at(86,28,12,1.05,tube) })))
        + text('カラー剤',185,262,42,'#c2447a') + text('発注お願いします',185,304,37,'#c2447a'),
  '03': halo(at(185,156,0,.94, sheep({ eyes:'keen', mouth:'w', arms:['M-34 56Q-62 66 -76 38','M34 56Q62 66 76 38'], front: at(-84,14,-16,1.05,scissors)+at(86,12,14,.95,comb) })))
        ,
  '04': halo(at(140,122,-4,.9, sheep({ eyes:'tired', mouth:'wavy', droop:48, arms:['M-34 58Q-46 84 -40 100','M34 58Q30 78 8 84'],
          mid: at(-44,-54,-24,.9,roller('#f7b733'))+at(0,-74,0,.9,roller('#8fcfe0'))+at(44,-54,24,.9,roller('#f58fb0')) }))
        + `<circle cx="234" cy="108" r="6" fill="#fff" ${S} stroke-width="4"/><circle cx="250" cy="92" r="9" fill="#fff" ${S} stroke-width="4"/><ellipse cx="302" cy="60" rx="50" ry="40" fill="#fff" ${S}/>` + at(302,60,0,1,onigiri))
        + text('お昼まだです…',185,288,46,'#4a6c8c'),
};
// 03は文字を上に
stickers['03'] = stickers['03'].replace('translate(185 156)','translate(185 185)') + text('今、施術中です！',185,60,43,'#2f7f73');

// 外枠との余白10pxを確保
for (const k in stickers) stickers[k] = `<g transform="translate(185 160) scale(.96) translate(-185 -160)">${stickers[k]}</g>`;

const css = process.env.FONT_CSS;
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
  for (const [k, v] of Object.entries(stickers)) await show(svg(v), 370, 320, `samples/${k}.png`, true);
  const ch = (g, n, d) => `<div style="flex:1;text-align:center;background:#fff;border-radius:20px;padding:18px 14px 20px">${svg(g,250,230,'-125 -105 250 240').replace('<svg','<svg style="margin:auto"')}<div style="font-size:23px;margin:8px 0">${n}</div><div style="font:15px/1.7 'Mochiy Pop One';color:#75625c">${d}</div></div>`;
  const row = (bg) => `<div style="display:flex;gap:12px;background:${bg};border-radius:20px;padding:14px;margin-top:16px">${Object.values(stickers).map(v => svg(v, 268, 232)).join('')}</div>`;
  await show(`<div style="width:1180px;padding:30px;background:#f3e9e1;color:${L}"><div style="font-size:26px;margin-bottom:16px">キャラクター3案</div><div style="display:flex;gap:16px">
    ${ch(sheep({eyes:'dot',mouth:'w',arms:['M-34 56Q-62 66 -72 38','M34 56Q58 74 46 88'],front:at(-80,14,-16,1,scissors)}),'A　もこ店長（ひつじ）','毛の色や髪型が毎回変わる')}
    ${ch(crab(),'B　チョキ蔵（カニ）','両手がハサミの職人気質')}${ch(cat(),'C　スミ先輩（黒猫）','クールなモード系の先輩')}</div>
    <div style="font-size:26px;margin-top:28px">見本スタンプ4個（A案）</div>${row('#8cabd9')}${row('#1d1f24')}</div>`, 1180, 1076, 'overview.png', false, 2);
  await b.close();
})();
