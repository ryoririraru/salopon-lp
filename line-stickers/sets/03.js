const { make, at, A, S, W0, L, RED, BLUE, GREEN, ORANGE, PINK, PURPLE, limb, spark, sweat, heart, glyph, confetti, tufts, wig, memo, pencil, scissors, comb, shiver, flower,
  cert, hachimaki, flame, sign, dryer, wind, stopwatch, wall, note, bouquet, key, towels, rods, night } = require('../lib');

const blown = tufts(W0, 'M-50 -70Q-96 -84 -112 -62Q-92 -62 -66 -44Z', 'M-60 -46Q-104 -48 -118 -22Q-96 -30 -64 -18Z', 'M-60 -20Q-94 -14 -100 10Q-82 -2 -54 0Z');
const sash = `<path d="M-30 42L-18 36L40 92L34 104Z" fill="#fff" ${S} stroke-width="4"/><path d="M-20 44L34 96" stroke="#d9566b" stroke-width="4"/>`;
const clap = `<path d="M-20 34L-34 22M0 30V14M20 34L34 22" stroke="#f2a03d" stroke-width="6" stroke-linecap="round"/>`;

const list = [
  make(['テスト','合格しました！'],RED,{eyes:'cry',mouth:'open',arms:['M-34 60Q-54 90 -38 92','M34 60Q54 90 38 92'],front:at(0,82,0,.84,cert)+limb('M-40 90H-39','#f6d9c4')+limb('M40 90H39','#f6d9c4')},{bg:confetti}),
  make(['次こそ','受かります！'],ORANGE,{eyes:'keen',mouth:'open',mid:hachimaki,arms:['M-34 58Q-66 66 -62 28','M34 58Q66 66 62 28']},{fg:at(-120,28,-6,1.15,flame)+at(120,28,6,1.15,flame)}),
  make(['チェック','お願いします'],BLUE,{eyes:'worry',mouth:'w',arms:[A.hipL,'M34 58Q58 84 78 76']},{x:154,fg:at(110,18,0,1.3,wig)+limb('M80 77H94','#f6d9c4')+sweat(-104,-50,1.1,-20)}),
  make(['カットモデル','募集中です'],PINK,{eyes:'dot',mouth:'open',arms:[A.hipL,'M34 58Q62 70 88 54']},{x:152,fg:at(108,-8,6,1.25,sign('モデル','募集'))+limb('M101 58H102','#f6d9c4')+spark(-110,-44,1.3)}),
  make(['ブロー練習中'],BLUE,{eyes:'smile',mouth:'w',back:blown,arms:[A.hipL,'M34 58Q70 74 96 40']},{x:172,fg:at(104,2,0,1.05,dryer)+limb('M112 38V40','#f6d9c4')+at(-104,52,0,.9,wind)}),
  make(['ワインディング','終わらない…'],PURPLE,{eyes:'tired',mouth:'wavy',droop:44,arms:[A.downL,'M34 58Q56 58 70 42']},{x:152,fg:at(118,30,0,1.35,wig+rods)+sweat(-100,-48,1.1,-20)}),
  make(['タイム更新','しました！'],GREEN,{eyes:'star',mouth:'open',arms:[A.skyL,A.upR],front:at(92,14,8,1.15,stopwatch)},{x:178,fg:spark(-128,-50,1.3)+spark(-142,-4,.8)}),
  make(['見学しても','いいですか？'],GREEN,{eyes:'dot',mouth:'w',headRot:-9,arms:['M34 60Q54 76 30 86'],front:at(12,84,-6,.72,memo)+limb('M34 92H33','#f6d9c4')},{x:206,y:112,s:.86,fg:at(-88,0,0,1,wall)+limb('M-60 44H-52','#f6d9c4')+glyph('？',112,-28,54,'#6fc3b4')}),
  make(['メモします！'],ORANGE,{eyes:'keen',mouth:'w',arms:['M-34 60Q-60 88 -36 88','M34 60Q66 76 40 72'],front:at(-4,86,-4,.95,note)+at(34,62,30,.95,pencil)+limb('M-38 92H-37','#f6d9c4')+limb('M44 66H45','#f6d9c4')},{fg:`<path d="M84 44l18 -8M88 62h20M82 80l18 8" stroke="#f2a03d" stroke-width="6" stroke-linecap="round"/>`+spark(-108,-30,1.2)}),
  make(['もう一回','お願いします'],RED,{eyes:'pain',mouth:'open',arms:[A.prayL,'M34 58Q78 60 82 10'],front:`<path d="M82 8V-16" stroke="${L}" stroke-width="17" stroke-linecap="round"/><path d="M82 10V-16" stroke="#f6d9c4" stroke-width="8" stroke-linecap="round"/><circle cx="82" cy="10" r="10" fill="#f6d9c4"/>`},{fg:glyph('1',126,14,62,RED)+sweat(-104,-46,1.1,-20)}),
  make(['先輩の技術','すごすぎる'],PURPLE,{eyes:'star',mouth:'w',arms:['M-34 60Q-52 82 -6 66','M34 60Q52 82 6 66'],front:at(0,34,0,.8,clap)},{fg:at(-122,24,-12,1.25,scissors)+at(124,16,12,1.15,comb)+spark(-92,-60,1.2)+spark(-152,-34,1)+spark(100,-58,1.2)+spark(152,-40,.9)}),
  make(['スタイリスト','デビューします！'],PINK,{eyes:'smile',mouth:'open',mid:flower(-44,-62,1.2,'#f58fb0'),arms:[A.skyL,A.upR],front:sash+limb('M34 56Q62 66 76 50','#f6d9c4')+at(90,16,10,1.05,bouquet)},{bg:confetti}),
  make(['鍵、開けて','おきます'],BLUE,{eyes:'wink',mouth:'w',arms:[A.hipL,A.upR],front:at(94,-6,14,1.05,key)},{x:172,fg:spark(136,-56,1.2)+spark(-112,-40,1)}),
  make(['タオル','たたみました'],GREEN,{eyes:'down',mouth:'w',arms:[A.hipL,'M34 58Q56 50 70 30']},{x:150,fg:at(118,62,0,1.12,towels)+spark(118,-54,1.3)+spark(152,-30,.8)}),
  make(['手が','ぷるぷるする'],PURPLE,{eyes:'worry',mouth:'wavy',droop:40,arms:['M-34 58Q-66 74 -86 62','M34 58Q66 74 86 62']},{fg:`<path d="M-112 42q-10 8 0 16t0 16M-128 46q-8 7 0 13t0 13M112 42q10 8 0 16t0 16M128 46q8 7 0 13t0 13" fill="none" stroke="#7fb7e6" stroke-width="6" stroke-linecap="round"/>`+sweat(-100,-46,1.1,-20)+sweat(100,-46,1.1,20)}),
  make(['居残り練習','してきます'],ORANGE,{eyes:'dot',mouth:'w',arms:[A.upL,A.hipR],front:at(-84,14,-16,1.05,scissors)},{x:190,fg:at(126,-20,0,1.05,night)}),
];

module.exports = {
  vol: 3, theme: 'アシスタント応援編', price: 120, list,
  hero: { eyes: 'keen', mouth: 'open', mid: hachimaki, arms: [A.upL, A.hipR], front: at(-80, 14, -16, 1, comb) },
  tab: { eyes: 'keen', mouth: 'open', mid: hachimaki },
  titleJa: 'がんばる美容師アシスタントのもこ店長',
  descJa: 'テスト合格の報告、カットモデル募集、居残り練習、先輩へのお願いまで。美容師アシスタントの毎日をひつじの「もこ店長」が応援する16個です。',
  titleEn: 'Moko the Sheep: Salon Assistant Life',
  descEn: 'Moko the hair stylist sheep cheers for salon assistants: passing tests, finding cut models, late practice and asking seniors for advice.',
  tags: 'がんばる／お願い／やったー／了解／ありがとう／おめでとう',
};
