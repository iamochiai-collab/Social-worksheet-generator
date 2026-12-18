// 国旗の 絵を 作る → src/generators/s00flag/part1.js(手で直さない。annotate もしない)
//   node tools/shakai/makeflags.js
// 絵は flag-icons(MIT ライセンス、4:3 の SVG)。小さい SVG は そのまま、
// 紋章などで 大きい SVG(6KB より大きい)は、ブラウザで 400×300 の WebP に して 軽くする。
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..', '..');
const src = fs.readFileSync(path.join(root, 'content', 's0kuni.js'), 'utf8');
const codes = [...src.matchAll(/^([a-z]{2})\|/gm)].map((m) => m[1]);
const dir = path.join(root, 'node_modules', 'flag-icons', 'flags', '4x3');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const out = {};
  let big = 0;
  for (const c of codes) {
    const svg = fs.readFileSync(path.join(dir, `${c}.svg`));
    const b64 = 'data:image/svg+xml;base64,' + svg.toString('base64');
    if (svg.length <= 6000) { out[c] = b64; continue; }
    big++;
    out[c] = await p.evaluate(async (u) => {
      const img = new Image();
      img.src = u;
      await img.decode();
      const cv = document.createElement('canvas');
      cv.width = 400; cv.height = 300;
      cv.getContext('2d').drawImage(img, 0, 0, 400, 300);
      return cv.toDataURL('image/webp', 0.82);
    }, b64);
  }
  await b.close();
  const js = `// 国旗の絵(tools/shakai/makeflags.js で作る。手で直さない)\n// flag-icons (https://github.com/lipis/flag-icons) MIT License\nvar s00flag = [];\nvar FLAG = ${JSON.stringify(out)};\n`;
  fs.mkdirSync(path.join(root, 'src', 'generators', 's00flag'), { recursive: true });
  fs.writeFileSync(path.join(root, 'src', 'generators', 's00flag', 'part1.js'), js);
  console.log(`flags ${codes.length} (webp ${big}) ${(js.length / 1024).toFixed(0)}KB`);
})();
