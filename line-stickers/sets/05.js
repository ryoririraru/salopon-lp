const { make, at, A, S, W0, L, RED, BLUE, GREEN, ORANGE, PINK, PURPLE, limb, spark, sweat, heart, glyph, tufts, comb, clock, speed, shiver, memo, note, wig, sheep, hachimaki, flower,
  pompom, petals, petal, books, toast, jacket, briefcase, pin, offer, toolcase, emptyBag, curry, diploma, dusk } = require('../lib');

const waves = `<path d="M-84 -78q14 -12 28 0t28 0t28 0t28 0t28 0t28 0M-84 -58q14 -12 28 0t28 0t28 0t28 0t28 0t28 0M-84 -38q14 -12 28 0t28 0t28 0t28 0t28 0t28 0M-84 -18q14 -12 28 0t28 0t28 0t28 0t28 0t28 0" fill="none" stroke="${L}" stroke-width="4" stroke-linecap="round" opacity=".5"/>`;
const swirl = (x, y) => `<path d="M${x} ${y}q0 -7 7 -7q10 0 10 10q0 13 -14 13q-17 0 -17 -18q0 -20 22 -20" fill="none" stroke="#7a55a8" stroke-width="5" stroke-linecap="round"/>`;
const shock = `<path d="M-26 -86L-20 -112M0 -90V-118M26 -86L20 -112" stroke="#d9566b" stroke-width="7" stroke-linecap="round" transform="translate(0 -14)"/>`;

const list = [
  make(['国家試験','がんばろう！'],ORANGE,{eyes:'smile',mouth:'open',arms:[A.skyL,A.skyR]},{y:114,fg:at(-102,-34,0,1,pompom('#f7b733'))+at(102,-34,20,1,pompom('#f58fb0'))}),
  make(['国試','受かりました！'],PINK,{eyes:'star',mouth:'open',legs:'M-17 100L-36 112M17 100L36 112',arms:[A.skyL,A.skyR],mid:flower(40,-60,1.2,'#f9b4c8')},{y:106,bg:petals}),
  make(['実技試験','緊張する…'],PURPLE,{eyes:'worry',mouth:'wavy',droop:42,arms:['M-34 60Q-30 84 -2 68','M34 60Q34 88 4 78']},{fg:shiver+heart(0,0,0)+heart(-112,44,1.5)+heart(112,44,1.5)}),
  make(['筆記、全然','覚えてない'],PURPLE,{eyes:'pain',mouth:'wavy',arms:['M-34 60Q-62 62 -56 30','M34 60Q62 62 56 30']},{fg:at(-120,56,0,.95,books)+swirl(106,-44)+swirl(128,10)}),
  make(['オールウェーブ','難しすぎる'],BLUE,{paint:waves,eyes:'tired',mouth:'wavy',arms:[A.upL,A.hipR],front:at(-84,12,-14,1,comb)},{fg:sweat(108,-52,1.2,20)+sweat(128,-12,.9,30)}),
  make(['遅刻します！'],RED,{eyes:'pain',mouth:'none',legs:'M-14 100L-44 108M16 100L30 116',arms:['M-34 58Q-60 60 -70 82','M34 58Q60 70 72 44'],mid:at(6,34,10,.82,toast)},{x:205,r:9,s:.95,fg:speed+sweat(-92,-76,1.1,-24)+at(118,-40,8,.9,clock)}),
  make(['課題','終わった？'],GREEN,{eyes:'dot',mouth:'w',headRot:7,arms:['M-34 60Q-56 82 -30 86','M34 60Q56 82 30 86'],front:at(0,82,0,.84,memo)+limb('M-30 90H-29','#f6d9c4')+limb('M30 90H29','#f6d9c4')},{fg:glyph('？',-120,10,62,'#6fc3b4')+glyph('？',124,-16,48,'#f2a03d')}),
  make(['ノート','見せて！'],RED,{eyes:'pain',mouth:'open',headY:8,arms:[A.prayL,A.prayR]},{fg:at(-122,10,-10,1,note)+spark(112,-40,1.3)+sweat(118,10,1,20)}),
  make(['就活','始めました'],BLUE,{eyes:'keen',mouth:'w',wear:jacket,armC:'#3d4a63',arms:[A.hipL,'M34 58Q58 74 72 70']},{x:168,fg:at(94,84,0,1,briefcase)+limb('M84 56H100','#f6d9c4')+spark(-112,-44,1.4)+spark(-130,0,.9)}),
  make(['サロン見学','行ってきます'],GREEN,{eyes:'smile',mouth:'open',wear:jacket,armC:'#3d4a63',arms:[A.skyL,A.hipR]},{x:176,fg:at(122,6,6,1.15,pin)}),
  make(['内定','もらいました！'],PINK,{eyes:'star',mouth:'open',wear:jacket,armC:'#3d4a63',arms:['M-34 60Q-58 84 -40 86','M34 60Q58 84 40 86'],front:at(0,78,0,.92,offer)+limb('M-42 86H-41','#f6d9c4')+limb('M42 86H41','#f6d9c4')},{fg:spark(-118,-48,1.5)+spark(118,-48,1.5)+heart(-130,6,1.3)+heart(130,6,1.3)}),
  make(['今日は','実習です'],ORANGE,{eyes:'dot',mouth:'open',arms:[A.outL,'M34 58Q62 66 82 56']},{x:160,fg:at(120,86,0,.95,toolcase)+limb('M90 50H120','#f6d9c4')+spark(108,-46,1.2)}),
  make(['ウィッグ','忘れた！'],RED,{eyes:'worry',mouth:'open',droop:46,arms:[A.skyL,'M34 58Q60 76 76 72']},{x:160,y:122,s:.82,fg:at(126,66,0,1.1,emptyBag)+shock+glyph('？',126,10,40,RED)}),
  make(['放課後','練習しよう'],ORANGE,{eyes:'smile',mouth:'open',arms:[A.upL,A.hipR],front:at(-84,14,-16,1,comb)},{x:136,s:.84,y:114,fg:at(128,10,0,.86,sheep({wool:'#c98a5b',eyes:'dot',mouth:'open',arms:[A.hipL,A.skyR]}))}),
  make(['学食いこう'],GREEN,{eyes:'star',mouth:'open',arms:['M-34 60Q-62 82 -50 88','M34 60Q62 82 50 88'],front:at(0,84,0,1,curry)+limb('M-54 92H-53','#f6d9c4')+limb('M54 92H53','#f6d9c4')},{fg:glyph('♪',-118,-16,50,'#f2a03d')+glyph('♪',118,-36,40,'#f2a03d')}),
  make(['卒業まで','あと少し'],PINK,{eyes:'down',mouth:'w',arms:[A.hipL,A.upR],front:at(84,4,-68,1.05,diploma)+limb('M76 38H77','#f6d9c4')},{bg:petals}),
];

module.exports = {
  vol: 5, theme: '美容学生編', price: 120, list,
  hero: { eyes: 'dot', mouth: 'open', arms: [A.upL, 'M34 58Q58 82 30 86'], mid: flower(40, -60, 1.2, '#f9b4c8'), front: at(-84, 12, -14, 1, comb) },
  tab: { eyes: 'dot', mouth: 'open', mid: flower(40, -58, 1.5, '#f9b4c8') },
  titleJa: 'もこ店長の美容学生スタンプ',
  descJa: '国家試験、実習、就活、放課後の練習まで。美容学生の毎日で使えるひつじの「もこ店長」16個です。友だちとの連絡や、試験前の応援にどうぞ。',
  titleEn: 'Moko the Sheep: Beauty School Days',
  descEn: 'Moko the stylist sheep goes back to beauty school: exams, practice, job hunting, lunch and graduation. Cheer on your classmates!',
  tags: 'がんばれ／合格／緊張／遅刻／お願い／うれしい',
};
