// 使い方: node build.js 01   → out/ に ZIP・申請入力シート・一覧画像を作る。規格外なら止まる
const fs = require('fs'), path = require('path'), os = require('os');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const { sheep, svg, halo, at, A, scissors } = require('./lib');

const id = process.argv[2], set = require(`./sets/${id}.js`), n = set.list.length;
const width = s => [...s].reduce((a, c) => a + (c.charCodeAt(0) > 255 ? 2 : 1), 0);
const errors = [];
if (![8, 16, 24, 32, 40].includes(n)) errors.push(`個数 ${n} は不可`);
for (const [k, max] of [['titleJa', 40], ['titleEn', 40], ['descJa', 160], ['descEn', 160]])
  if (!set[k] || width(set[k]) > max) errors.push(`${k}: ${width(set[k] || '')}/${max}`);
if (errors.length) throw new Error(errors.join('\n'));

// フォント（SIL OFL）。無ければ取得する
const fontDir = path.join(os.tmpdir(), 'moko-font'), css = path.join(fontDir, 'node_modules/@fontsource/mochiy-pop-one/index.css');
if (!fs.existsSync(css)) { fs.mkdirSync(fontDir, { recursive: true }); execFileSync('npm', ['i', '--silent', '--prefix', fontDir, '@fontsource/mochiy-pop-one']); }

const base = `もこ店長_第${set.vol}弾_${set.theme}_${n}個`;
const out = path.join(__dirname, 'out', id), png = path.join(out, 'png');
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(png, { recursive: true });
// 外枠との余白10pxを確保
const stickers = set.list.map((g, i) => [String(i + 1).padStart(2, '0'), `<g transform="translate(185 160) scale(.96) translate(-185 -160)">${g}</g>`]);

(async () => {
  const b = await chromium.launch(), tmp = path.join(out, 'tmp.html');
  const show = async (html, w, h, file, clear) => {
    const q = await b.newPage({ viewport: { width: w, height: h } });
    fs.writeFileSync(tmp, `<meta charset=utf-8><link rel=stylesheet href="file://${css}"><style>*{margin:0;box-sizing:border-box}svg{display:block}</style>${html}`);
    await q.goto('file://' + tmp); await q.evaluate(() => document.fonts.ready);
    if (/<text/.test(html) && !await q.evaluate(() => [...document.fonts].some(f => f.status === 'loaded'))) throw new Error('フォントが読み込めていません');
    await q.screenshot({ path: file, omitBackground: clear, fullPage: !clear }); await q.close();
  };
  for (const [k, v] of stickers) await show(svg(v), 370, 320, `${png}/${k}.png`, true);
  const hero = sheep(set.hero || { eyes: 'dot', mouth: 'open', arms: [A.upL, A.hipR], front: at(-84, 14, -16, 1.05, scissors) });
  await show(svg(halo(at(127, 110, 0, .87, hero)), 240, 240, '0 0 240 240'), 240, 240, `${png}/main.png`, true);
  const head = sheep(set.tab || { eyes: 'dot', mouth: 'w' }).replace(/^[\s\S]*?(?=<g transform="translate\(0 0\) rotate)/, '');
  await show(svg(halo(at(48, 42, 0, .32, head)), 96, 74, '0 0 96 74'), 96, 74, `${png}/tab.png`, true);
  const grid = bg => `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;background:${bg};padding:24px">${stickers.map(([, v]) => svg(v, 296, 256)).join('')}</div>`;
  await show(grid('#8cabd9') + grid('#1d1f24'), 1280, 800, `${out}/preview.png`, false);

  // 検査: サイズ・背景透過・余白・容量
  const q = await b.newPage();
  for (const f of fs.readdirSync(png)) {
    const buf = fs.readFileSync(`${png}/${f}`);
    const r = await q.evaluate(async u => {
      const i = new Image(); i.src = u; await i.decode();
      const c = document.createElement('canvas'); c.width = i.width; c.height = i.height;
      const x = c.getContext('2d'); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, i.width, i.height).data;
      let l = 1e9, t = 1e9, R = -1, B = -1, clear = 0;
      for (let y = 0; y < i.height; y++) for (let z = 0; z < i.width; z++) if (d[(y * i.width + z) * 4 + 3]) { l = Math.min(l, z); t = Math.min(t, y); R = Math.max(R, z); B = Math.max(B, y); } else clear++;
      return { w: i.width, h: i.height, m: Math.min(l, t, i.width - 1 - R, i.height - 1 - B), clear: clear / (i.width * i.height) };
    }, 'data:image/png;base64,' + buf.toString('base64'));
    const [w, h, m] = f === 'main.png' ? [240, 240, 5] : f === 'tab.png' ? [96, 74, 3] : [370, 320, 10];
    if (r.w !== w || r.h !== h) errors.push(`${f}: サイズ ${r.w}x${r.h}`);
    if (r.m < m) errors.push(`${f}: 余白 ${r.m}px（${m}px必要）`);
    if (r.clear < .2) errors.push(`${f}: 透過 ${(r.clear * 100).toFixed()}%`);
    if (buf.length > 1e6) errors.push(`${f}: 1MB超`);
  }
  await b.close(); fs.rmSync(tmp);
  if (errors.length) { console.error('NG\n' + errors.join('\n')); process.exit(1); }

  const zip = `${out}/${base}.zip`;
  execFileSync('zip', ['-q', '-j', zip, ...fs.readdirSync(png).sort().map(f => `${png}/${f}`)]);
  fs.writeFileSync(`${out}/申請入力シート_もこ店長_第${set.vol}弾.md`, `# 申請入力シート もこ店長 第${set.vol}弾「${set.theme}」

- アップロード：${base}.zip
- 種類：スタンプ／個数：${n}個
- タイトル（日本語）：${set.titleJa}
- 説明文（日本語）：${set.descJa}
- タイトル（英語）：${set.titleEn}
- 説明文（英語）：${set.descEn}
- クリエイター名（日本語）：もこ店長
- クリエイター名（英語）：Moko Tencho
- コピーライト：2026 Moko Tencho
- タグ：${set.tags}
- 写真の使用：使用していません
- AIの使用：AIを使用しています
- 販売エリア：日本のみ
- 価格：${set.price}円

画像は背景透過PNG。スタンプ370×320px、メイン240×240px、タブ96×74px。
`.replace('2026 Moko', `${new Date().getFullYear()} Moko`));
  console.log('OK', base); console.log(execFileSync('sha256sum', [zip]).toString() + execFileSync('sh', ['-c', `sha256sum "${out}"/*.md`]));
})();
