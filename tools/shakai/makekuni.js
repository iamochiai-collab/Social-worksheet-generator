// せかいの くにを しろう 用の 地図データ:197か国の ばしょ(★の いち)、くにの かたち(ぬる ため)、となりの くに
//   node tools/shakai/makekuni.js   → src/generators/s00kmap/part1.js(手で直さない)
// もと: world-atlas(Natural Earth、パブリックドメイン)。国の コードの 対応は i18n-iso-countries
// 地図は s00map の 世界地図と おなじ 図法(日本が まん中、はば 160mm)
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..', '..');
const req = (m) => require(path.join(root, 'node_modules', m));
const topo = req('topojson-client'), d3 = req('d3-geo'), iso = req('i18n-iso-countries');
const r1 = (v) => Math.round(v * 10) / 10;
function pathOf(geo, proj) {
  const ctx = { s: "", moveTo(x, y) { this.s += `M${r1(x)} ${r1(y)}`; }, lineTo(x, y) { this.s += `L${r1(x)} ${r1(y)}`; }, closePath() { this.s += "Z"; }, arc() {} };
  d3.geoPath(proj, ctx)(geo);
  return ctx.s.replace(/L([\d.\-]+) ([\d.\-]+)(?=L\1 \2)/g, "");
}
// 国の 一覧(content/s0kuni.js)
const src = fs.readFileSync(path.join(root, 'content', 's0kuni.js'), 'utf8');
const codes = [...src.matchAll(/^([a-z]{2})\|/gm)].map((m) => m[1]);
const WW = 160;
const wproj = d3.geoEquirectangular().rotate([-150, 0]).fitWidth(WW, { type: "Sphere" });
const gp = d3.geoPath(wproj);
// world-atlas の id(ISO の 番号) → コード。コソボなど 番号の ない 国は 名前で
const BYNAME = { "Kosovo": "xk", "N. Cyprus": "cy", "Somaliland": "so" };
const codeOf = (f) => BYNAME[f.properties.name] || (f.id && iso.numericToAlpha2(f.id) || "").toLowerCase();
const load = (n) => { const t = req(`world-atlas/countries-${n}.json`); return { t, fs: topo.feature(t, t.objects.countries).features }; };
const w110 = load('110m'), w50 = load('50m');
const K = {};
for (const c of codes) K[c] = {};
// かたち(110m)
for (const f of w110.fs) {
  const c = codeOf(f);
  if (!K[c] || BYNAME[f.properties.name] && c !== "xk") continue;
  K[c].d = pathOf(f, wproj);
}
// ばしょ(50m の 中心。島が はなれて いる 国は いちばん 大きい 島の 中心)
for (const f of w50.fs) {
  const c = codeOf(f);
  if (!K[c] || BYNAME[f.properties.name] && c !== "xk") continue;
  let g = f;
  if (f.geometry.type === "MultiPolygon") {
    const big = f.geometry.coordinates.map((p) => ({ type: "Polygon", coordinates: p })).sort((a, b) => d3.geoArea(b) - d3.geoArea(a))[0];
    g = big;
  }
  const p = gp.centroid(g);
  K[c].c = [r1(p[0]), r1(p[1])];
}
// となりの 国(50m で 国ざかいを きょうゆう)
const geoms = w50.t.objects.countries.geometries;
const nb = topo.neighbors(geoms);
geoms.forEach((g, i) => {
  const c = codeOf(w50.fs[i]);
  if (!K[c]) return;
  const set = new Set(K[c].nb || []);
  for (const j of nb[i]) { const d = codeOf(w50.fs[j]); if (K[d] && d !== c) set.add(d); }
  K[c].nb = [...set];
});
// 海外の 領土で となりに なる ものは のぞく(フランス領ギアナ、セウタ・メリリャ など)
const NOT = { fr: ["br", "sr"], br: ["fr"], sr: ["fr"], es: ["ma"], ma: ["es"] };
for (const [a, list] of Object.entries(NOT)) if (K[a]) K[a].nb = K[a].nb.filter((x) => !list.includes(x));
// 50m に ない 小さな 国(経度・緯度)
const MANUAL = { tv: [179.2, -8.5] };
for (const [c, ll] of Object.entries(MANUAL)) if (!K[c].c) K[c].c = wproj(ll).map(r1);
const miss = codes.filter((c) => !K[c].c);
if (miss.length) console.log('ばしょが ない:', miss.join(' '));
const out = `// このファイルは tools/shakai/makekuni.js が 作ったもの(手で直さない)
// もと: world-atlas(Natural Earth、パブリックドメイン)。s00map の 世界地図と おなじ 図法
var s00kmap = [];
var KMAP = ${JSON.stringify(K)};
`;
fs.mkdirSync(path.join(root, 'src', 'generators', 's00kmap'), { recursive: true });
fs.writeFileSync(path.join(root, 'src', 'generators', 's00kmap', 'part1.js'), out);
console.log('s00kmap', (out.length / 1024).toFixed(0), 'KB', 'path', codes.filter((c) => K[c].d).length, '/', codes.length);
