const { make, at, A, S, W0, L, RED, BLUE, GREEN, ORANGE, PINK, PURPLE, limb, spark, sweat, heart, glyph, tufts, comb, mirror, memo, aid,
  bowl, dyeBrush, foils, timer, chart, arrow, colorShampoo, again, splat } = require('../lib');

const rainbow = ['#f28b8b','#f7b56b','#f7dc6f','#8fd19e','#7fc4e8','#9aa8ec','#c9a0e0'];
const wedge = rainbow.map((c, i) => `<rect x="${-90+i*26}" y="-110" width="26" height="130" fill="${c}"/>`).join('');
const locks = c => tufts(c, 'M-70 -24Q-92 20 -78 62Q-64 74 -56 60Q-46 74 -38 58V-16Z', 'M70 -24Q92 20 78 62Q64 74 56 60Q46 74 38 58V-16Z');
const streaks = `<path d="M-66 -60Q-68 -40 -62 -14M-50 -76Q-54 -50 -48 -20M-34 -90Q-40 -64 -34 -34M-16 -96Q-20 -70 -16 -40M2 -96Q0 -70 2 -36M20 -96Q20 -70 20 -38M38 -88Q38 -62 36 -34M54 -74Q52 -50 50 -20M68 -58Q66 -40 64 -14" fill="none" stroke="#e4e8eb" stroke-width="4.5" stroke-linecap="round"/>`;

const list = [
  make(['ブリーチ','入ります'],ORANGE,{wool:'#f9e08a',eyes:'keen',mouth:'w',arms:[A.upL,'M34 58Q58 78 72 70'],front:at(-84,16,-14,1.05,dyeBrush('#dfe9f5'))+at(98,62,0,.95,bowl('#bcd3ee'))+limb('M70 72H71','#f6d9c4')},{x:172}),
  make(['あと10分','おきます'],PINK,{eyes:'down',mouth:'w',mid:foils,arms:[A.hipL,A.upR],front:at(96,16,8,1.05,timer('10'))},{x:172}),
  make(['きれいに','入りました！'],PINK,{wool:'#f7a3c0',eyes:'smile',mouth:'open',arms:[A.skyL,A.skyR]},{fg:spark(-130,-54,1.4)+spark(130,-54,1.4)+heart(-136,4,1.3)+heart(136,4,1.3)}),
  make(['何色に','しますか？'],BLUE,{wool:'#a9d6ee',eyes:'dot',mouth:'open',arms:[A.hipL,'M34 58Q62 68 80 50']},{x:156,fg:at(118,6,6,1.1,chart)+limb('M82 48H86','#f6d9c4')+glyph('？',-112,-16,56,'#6fc3b4')}),
  make(['透明感','出ました！'],BLUE,{wool:'#b9c6d6',eyes:'star',mouth:'open',arms:['M-34 60Q-62 62 -46 32','M34 60Q62 62 46 32']},{fg:spark(-112,-50,1.6,'#9cc9ea')+spark(-136,-4,1,'#9cc9ea')+spark(114,-50,1.1,'#9cc9ea')+spark(136,0,1.6,'#9cc9ea')+spark(104,44,.9,'#9cc9ea')}),
  make(['根元が','気になる頃です'],ORANGE,{wool:'#e3a25f',paint:`<path d="M-90 -110H90V-62Q70 -74 52 -62Q32 -76 14 -62Q-6 -76 -24 -62Q-44 -76 -60 -62Q-76 -72 -90 -62Z" fill="#6b4536"/>`,eyes:'worry',mouth:'w',arms:['M-34 58Q-96 46 -62 -34',A.upR],front:at(96,-2,10,1,mirror)}),
  make(['トーン','上げたいです'],ORANGE,{wool:'#efcf94',eyes:'dot',mouth:'open',arms:[A.hipL,'M34 58Q82 56 88 0']},{x:172,fg:at(132,-10,0,1.05,arrow('#f7b733'))+spark(-112,-42,1.3)}),
  make(['暗めに','お願いします'],PURPLE,{wool:'#6b4a3e',eyes:'wink',mouth:'w',arms:['M-34 58Q-62 84 -82 74',A.hipR]},{x:198,fg:at(-128,30,180,1.05,arrow('#8a6a5c'))+spark(112,-42,1.1)}),
  make(['インナーカラー','入れたい！'],PURPLE,{wool:'#f3dfc0',puffC:['#a98bd6',0,0,0,0,0,0,'#a98bd6'],back:locks('#a98bd6'),eyes:'star',mouth:'open',arms:['M-34 60Q-70 78 -72 42','M34 60Q70 78 72 42']},{fg:spark(-124,-40,1.3,'#a98bd6')+spark(124,-40,1.3,'#a98bd6')}),
  make(['白髪ぼかし','できますよ'],GREEN,{wool:'#a7adb3',paint:streaks,eyes:'smile',mouth:'w',arms:[A.upL,A.hipR],front:at(-86,12,-14,1,comb)},{fg:spark(112,-46,1.4)+spark(132,-2,.9)}),
  make(['パッチテスト','お願いします'],GREEN,{wool:'#bfe3c6',eyes:'dot',mouth:'w',arms:[A.hipL,'M34 58Q70 70 98 30'],front:at(76,54,-46,1.5,aid)},{x:176,fg:glyph('！',124,-8,52,GREEN)+`<path d="M100 58l14 10M88 74l6 16" stroke="#f2a03d" stroke-width="6" stroke-linecap="round"/>`}),
  make(['色落ちも','かわいい'],PINK,{wool:'#f9c9d6',paint:`<path d="M-90 -110H90V-70H-90Z" fill="#ee8fb0"/><path d="M-90 -72H90V-44H-90Z" fill="#f4acc4"/>`,eyes:'down',mouth:'w',headRot:-6,arms:['M-34 60Q-62 62 -48 34','M34 60Q62 62 48 34']},{fg:heart(-114,-36,1.5)+heart(-134,10,.9)+heart(114,-40,.9)+heart(132,2,1.5)}),
  make(['カラーシャンプー','使ってね'],PURPLE,{wool:'#d9c8f0',eyes:'wink',mouth:'open',arms:[A.hipL,A.upR],front:at(94,10,8,1.25,colorShampoo)},{x:174,fg:`<circle cx="-110" cy="-40" r="12" fill="#efe6fb" stroke="#a98bd6" stroke-width="4"/><circle cx="-130" cy="-6" r="8" fill="#efe6fb" stroke="#a98bd6" stroke-width="4"/><circle cx="-104" cy="20" r="6" fill="#efe6fb" stroke="#a98bd6" stroke-width="4"/>`}),
  make(['前回と','同じ色で'],GREEN,{wool:'#c98a5b',eyes:'dot',mouth:'w',arms:['M-34 60Q-56 82 -30 86','M34 60Q56 82 30 86'],front:at(0,80,0,.84,memo)+limb('M-30 88H-29','#f6d9c4')+limb('M30 88H29','#f6d9c4')},{fg:at(-126,0,0,1.05,again)+`<circle cx="124" cy="-50" r="18" fill="#c98a5b" ${S}/><path d="M110 -18H138M110 -4H138" stroke="${L}" stroke-width="8" stroke-linecap="round"/><circle cx="124" cy="28" r="18" fill="#c98a5b" ${S}/>`}),
  make(['思ったより','派手になった…'],RED,{wool:'#f7dc6f',paint:wedge,bangsC:'#8fd19e',eyes:'worry',mouth:'wavy',droop:42,arms:['M-34 60Q-62 62 -56 30','M34 60Q62 62 56 30']},{fg:sweat(-110,-48,1.2,-20)+sweat(110,-48,1.2,20)+sweat(128,-8,.9,30)}),
  make(['エプロンに','ついちゃった'],RED,{wool:'#8fd6c8',eyes:'pain',mouth:'open',arms:['M-34 58Q-66 72 -80 52','M34 58Q66 72 80 52'],front:splat(-12,72,1.1,'#f07ba0')+splat(16,92,.8,'#f07ba0')+splat(12,62,.5,'#f07ba0')+at(90,30,24,1,dyeBrush('#f07ba0'))},{fg:splat(-112,-30,1,'#f07ba0')+splat(-130,14,.6,'#f07ba0')+splat(122,-44,.8,'#f07ba0')}),
];

module.exports = {
  vol: 4, theme: 'カラー編', price: 120, list,
  hero: { wool: '#f7a3c0', eyes: 'dot', mouth: 'open', arms: [A.upL, A.hipR], front: at(-84, 16, -14, 1.05, dyeBrush('#a98bd6')) },
  tab: { wool: '#f7a3c0', eyes: 'smile', mouth: 'w' },
  titleJa: '毎回髪色が変わる もこ店長のカラー編',
  descJa: '16個ぜんぶ髪色がちがう、ひつじの美容師「もこ店長」。ブリーチ、インナーカラー、パッチテストなど、ヘアカラーの相談や連絡に使えます。',
  titleEn: 'Moko the Stylist Sheep: Hair Color',
  descEn: 'Moko the stylist sheep wears a new hair color in every sticker. Handy for color talk: bleach, inner color, patch tests, roots and fading.',
  tags: 'かわいい／お願い／きれい／キラキラ／いいね／ショック',
};
