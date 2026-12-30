const { make, at, A, S, W0, L, RED, BLUE, GREEN, ORANGE, PINK, PURPLE, box, limb, spark, sweat, heart, glyph, bolt, comb, cal, confetti, tufts, clock,
  flake, mikan, kagami, kadomatsu, sensu, lucky, horn, flower, humid, snowman, scarf, train, heater, kotatsu, shiver, shuttle } = require('../lib');

const kanzashi = flower(-46,-62,1.15,'#f58fb0') + flower(-24,-82,.95,'#fff') + flower(-62,-38,.85,'#d9566b') + `<path d="M-66 -24V2M-56 -22V-2" stroke="#f7b733" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 8"/>`;
const bun = tufts(W0, 'M-30 -84Q-40 -124 0 -126Q40 -124 30 -84Z') + `<path d="M-14 -106Q0 -116 14 -104" fill="none" ${S} stroke-width="3" opacity=".4"/>`;

const list = [
  make(['あけまして','おめでとう！'],RED,{eyes:'smile',mouth:'open',arms:[A.skyL,A.skyR],mid:at(0,-90,0,.62,kagami)},{y:122,s:.8,fg:at(-146,40,0,1.1,kadomatsu)+at(146,40,0,1.1,kadomatsu)}),
  make(['今年もよろしく','お願いします'],RED,{eyes:'down',mouth:'w',headY:30,faceY:7,arms:['M-36 70Q-66 80 -72 102','M36 70Q66 80 72 102']},{y:102,fg:at(-126,14,-14,1,sensu)+at(126,14,14,1,sensu)}),
  make(['よいお年を！'],PURPLE,{eyes:'wink',mouth:'open',arms:[A.hipL,A.skyR],front:scarf('#6fc3b4')},{x:178,fg:`<path d="M116 -36q10 14 4 30M132 -42q14 22 6 44" fill="none" stroke="#9fb4c4" stroke-width="5" stroke-linecap="round"/>`+spark(-116,-50,1.4)+spark(-134,0,.9)+spark(-100,34,.7)}),
  make(['年始の営業日を','お知らせします'],BLUE,{eyes:'dot',mouth:'open',arms:[A.upL,A.upR],front:at(-96,18,-8,1.05,cal)+at(94,22,-14,1,horn)}),
  make(['初売り','やってます！'],RED,{eyes:'star',mouth:'open',arms:[A.upL,A.upR],front:at(-92,48,-6,.95,lucky)+at(92,48,6,.95,lucky)},{fg:spark(-112,-52,1.3)+spark(112,-52,1.3)}),
  make(['成人式の','ご予約受付中'],PINK,{eyes:'dot',mouth:'w',arms:[A.outL,A.upR],mid:flower(44,-62,1.2,'#f58fb0')+flower(62,-40,.8,'#fff'),front:at(100,22,8,1.15,cal)},{x:178,fg:flower(-112,-46,1.1,'#f58fb0')+flower(-130,-2,.8,'#d9566b')}),
  make(['振袖ヘア','完成です！'],PINK,{eyes:'smile',mouth:'open',back:bun,mid:kanzashi,arms:[A.hipL,A.upR],front:at(86,12,14,.95,comb)},{y:122,s:.8,fg:spark(-116,-40,1.4)+spark(120,-62,1.2)+spark(-132,10,.9)}),
  make(['静電気が','すごい…'],PURPLE,{eyes:'worry',mouth:'wavy',arms:['M-34 60Q-62 62 -56 30','M34 60Q62 62 56 30'],
    back:tufts(W0,'M-62 -20L-112 -14L-66 -44Z','M-60 -44L-104 -70L-46 -72Z','M-44 -70L-66 -118L-18 -86Z','M-16 -86L0 -130L18 -86Z','M20 -86L66 -118L46 -70Z','M46 -72L104 -70L60 -44Z','M66 -44L112 -14L62 -20Z')},{y:126,s:.78,fg:at(-140,-40,-10,1,bolt)+at(140,-40,10,1,bolt)+at(-124,30,14,.8,bolt)+at(124,30,-14,.8,bolt)}),
  make(['乾燥に','ご注意ください'],GREEN,{eyes:'dot',mouth:'w',arms:[A.hipL,'M34 58Q60 78 76 66']},{x:160,fg:at(122,58,0,1.1,humid)}),
  make(['雪なので','ゆっくりどうぞ'],BLUE,{eyes:'smile',mouth:'w',arms:['M-34 56Q-58 66 -72 56',A.hipR]},{x:212,fg:at(-126,50,0,1.05,snowman)+flake(-96,-66,1)+flake(-150,-44,.8)+flake(108,-60,1.1)+flake(118,0,.8)}),
  make(['寒いので','暖かくして来てね'],ORANGE,{eyes:'dot',mouth:'open',arms:[A.prayL,A.prayR],front:scarf('#e8785a')},{fg:heart(-114,-30,1.4)+heart(-134,14,.9)+heart(114,-36,1)+heart(130,8,1.4)}),
  make(['電車が','止まってます'],PURPLE,{eyes:'worry',mouth:'wavy',droop:42,arms:[A.upL,'M34 58Q56 74 66 62']},{x:148,fg:at(130,36,0,1,train)+sweat(-100,-56,1.2,-20)+flake(-118,4,.9)+flake(96,-72,.9)}),
  make(['暖房','つけておきます'],ORANGE,{eyes:'down',mouth:'w',arms:[A.hipL,'M34 58Q58 62 78 48']},{x:160,fg:at(126,60,0,1.05,heater)+`<path d="M104 6q-8 -9 0 -18t0 -18M126 6q-8 -9 0 -18t0 -18M148 6q-8 -9 0 -18t0 -18" fill="none" stroke="#f2a03d" stroke-width="6" stroke-linecap="round"/>`}),
  make(['朝練','寒すぎる…'],BLUE,{eyes:'pain',mouth:'wavy',droop:46,arms:['M-34 60Q-30 90 14 74','M34 60Q30 90 -14 78']},{fg:shiver+flake(-108,-66,1)+flake(108,-66,1)}),
  make(['お餅食べすぎた'],GREEN,{eyes:'tired',mouth:'w',arms:['M-46 66Q-66 84 -34 92','M46 66Q66 84 34 92'],behind:'',front:`<ellipse cy="84" rx="50" ry="36" fill="#4d7c8a" ${S}/><path d="M-20 78H20V96Q0 104 -20 96Z" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>${limb('M-46 66Q-62 88 -36 92','#f6d9c4')}${limb('M46 66Q62 88 36 92','#f6d9c4')}`},{x:166,fg:at(122,70,0,.95,kagami)}),
  make(['こたつから','出られない'],ORANGE,{eyes:'down',mouth:'w',arms:[]},{y:108,fg:kotatsu+limb('M-32 50H-20','#f6d9c4')+limb('M32 50H20','#f6d9c4')+at(68,36,0,1,mikan)+at(92,38,20,.9,mikan)+at(-78,37,0,.95,mikan)}),
];

module.exports = {
  vol: 2, theme: '年始・冬のサロン編', price: 120, list,
  hero: { eyes: 'dot', mouth: 'open', arms: [A.upL, A.hipR], front: scarf('#e8785a') + at(-78, 14, -14, .8, sensu) },
  tab: { eyes: 'smile', mouth: 'w', mid: flower(40, -58, 1.5, '#f58fb0') },
  titleJa: 'もこ店長の年始と冬のサロン連絡',
  descJa: 'ひつじの美容師「もこ店長」の冬セット。年始のごあいさつ、成人式、雪の日の連絡から、静電気やこたつの本音まで。美容室で働く方が冬に使いやすい16個です。',
  titleEn: 'Moko the Stylist Sheep: Winter Salon',
  descEn: 'Winter phrases from Moko the hair stylist sheep: New Year greetings, Coming of Age Day hair, snowy-day messages, static hair and cozy kotatsu time.',
  tags: 'あけましておめでとう／よろしく／寒い／雪／お知らせ／お願い',
};
