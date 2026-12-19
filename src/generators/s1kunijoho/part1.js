// このファイルは tools/rika/annotate.js が content/s1kunijoho.js から作ったもの。直すときは content/s1kunijoho.js を直して作りなおす。
// せかいの くにを しろう(小2 さきどり社会・特別支援)
// プリントの 上に くにの じょうほうカード(こっき・ちず・しゅと・ことば など)、下の もんだいは カードを みれば こたえられる(よみとり)
var KUNI_JOHO_OPT = [];
var s1kunijoho = (() => {
  const { figs, T, LV, noRuby } = RK;
  const { worldMap } = SD;
  const K = (c) => KUNI_BY[c];

  // くにの じょうほう(ひらがな・カタカナ)
  // コード|ちずの なまえ|ことば|こんにちは|ゆうめいな ところ|たべもの|ひとこと|★(1=よく しられた くに)
  const INFO = `
us|アメリカ{合衆国|がっしゅうこく}|えいご|ハロー|じゆうの めがみぞう|ハンバーガー|50の しゅうが あつまって できた くに|1
gb|イギリス|えいご|ハロー|ビッグ・ベン(とけいだい)|フィッシュ・アンド・チップス|サッカーが うまれた くに|1
fr|フランス|フランスご|ボンジュール|エッフェルとう|クロワッサン|せかいから たくさんの ひとが あそびに くる くに|1
de|ドイツ|ドイツご|グーテン・ターク|ノイシュバンシュタインじょう|ソーセージ|くるまづくりが さかんな くに|1
it|イタリア|イタリアご|ボンジョルノ|ピサの しゃとう|ピザ|ながぐつの かたちを した くに|1
cn|{中国|ちゅうごく}|ちゅうごくご|ニーハオ|ばんりの ちょうじょう|ぎょうざ|パンダが すんで いる くに|1
kr|{韓国|かんこく}|かんこくご|アンニョンハセヨ|キョンボックン(おしろ)|キムチ|にほんの となりの くに|1
ca|カナダ|えいご・フランスご|ハロー・ボンジュール|ナイアガラの たき|メープルシロップ|こっきに かえでの はが かかれて いる|1
br|ブラジル|ポルトガルご|オラ|キリストの ぞう|シュラスコ|サッカーが とても つよい くに|1
au|オーストラリア|えいご|ハロー|ウルル(おおきな いわ)|ミートパイ|コアラや カンガルーが すんで いる|1
in|インド|ヒンディーご など|ナマステ|タージ・マハル|カレー|ひとの かずが とても おおい くに|1
ru|ロシア|ロシアご|ズドラーストヴィチェ|あかの ひろば|ピロシキ|せかいで いちばん ひろい くに|1
eg|エジプト|アラビアご|アッサラーム・アライクム|ピラミッド|コシャリ|ナイルがわが ながれて いる くに|1
th|タイ|タイご|サワッディー|ワット・アルン(おてら)|トムヤムクン|ぞうを たいせつに して いる くに|1
mx|メキシコ|スペインご|オラ|テオティワカンの ピラミッド|タコス|サボテンが たくさん ある くに|1
es|スペイン|スペインご|オラ|サグラダ・ファミリア|パエリア|フラメンコの おどりが ゆうめい|2
ch|スイス|ドイツご・フランスご など|グリュエツィ|マッターホルン(やま)|チーズフォンデュ|アルプスの やまが ある くに|2
tr|トルコ|トルコご|メルハバ|カッパドキア|ケバブ|アジアと ヨーロッパの あいだに ある くに|2
gr|ギリシャ|ギリシャご|ヤーサス|パルテノンしんでん|オリーブ|むかしの オリンピックが はじまった くに|2
se|スウェーデン|スウェーデンご|ヘイ|ガムラ・スタン(ふるい まち)|ミートボール|ノーベルしょうの しきが ある くに|2
ke|ケニア|スワヒリご・えいご|ジャンボ|マサイマラ(どうぶつの いる そうげん)|ウガリ|ライオンや キリンが すんで いる|2
ar|アルゼンチン|スペインご|オラ|イグアスの たき|アサード(やきにく)|タンゴの おどりが うまれた くに|2
nz|ニュージーランド|えいご・マオリご|キア・オラ|マウント・クック(やま)|キウイフルーツ|ひとより ひつじの ほうが おおい くに|2
vn|ベトナム|ベトナムご|シンチャオ|ハロンわん|フォー|こめづくりが さかんな くに|2
ph|フィリピン|フィリピノご・えいご|マガンダン・ハポン|ボラカイとう|アドボ|7000より おおくの しまが ある くに|2
id|インドネシア|インドネシアご|スラマット・シアン|ボロブドゥール(おてら)|ナシゴレン|たくさんの しまが ある くに|2
sa|サウジアラビア|アラビアご|アッサラーム・アライクム|ひろい さばく|デーツ(なつめやしの み)|せきゆが たくさん とれる くに|2
nl|オランダ|オランダご|ハロー|キンデルダイクの ふうしゃ|チーズ|チューリップの はなが ゆうめいな くに|2
pe|ペルー|スペインご|オラ|マチュ・ピチュ|セビーチェ|アンデスの やまが ある くに|2
`.trim().split("\n").map((l) => {
    // ちずの なまえ(漢字)に ふりがなが つくので、さきに ふりがなを とってから わける
    const [code, map, kotoba, hello, place, food, hito, lv] = noRuby(l.trim()).split("|");
    return { code, map, kotoba, hello, place, food, hito, lv: Number(lv), ...K(code) };
  });
  const BY = Object.fromEntries(INFO.map((k) => [k.code, k]));
  // ちずで ちいさい くには、★を すこし はなして せんで むすぶ(ちずの 単位)
  const OFF = { gb: [-5, -4], fr: [-6, 3], de: [3, -6], it: [3, 6], kr: [6, 3], ch: [-5, 6], gr: [4, 6], se: [-4, -6], nl: [-6, -4], vn: [5, 6], ph: [6, 2], th: [-5, 6], tr: [3, -6], eg: [-5, 5], ke: [6, 3], nz: [5, 4], mx: [-6, 4], pe: [-6, 3] };

  // ===== じょうほうカード =====
  const fitSize = (s, room, max) => Math.min(max, room / Math.max(1, [...s].length));
  // ながい ことばは、まんなかに ちかい「 」か「・」で 2行に わける
  function split2(s) {
    const a = [...s], cut = [];
    a.forEach((ch, i) => { if (i > 0 && (a[i - 1] === " " || a[i - 1] === "・" || ch === "(")) cut.push(i); });
    const at = cut.length ? cut.reduce((b, i) => (Math.abs(i - a.length / 2) < Math.abs(b - a.length / 2) ? i : b)) : Math.ceil(a.length / 2);
    return [a.slice(0, at).join("").trim(), a.slice(at).join("").trim()];
  }
  const W = 172, LW = 66, RX = 70, RW = W - RX - 1, LBL = 30, RH = 10;
  function card(k) {
    const rows = [
      ["くにの なまえ", k.name, true],
      ["しゅと", k.cap],
      ["ある ところ", k.shu],
      ["ことば", k.kotoba],
      ["こんにちは", `「${k.hello}」`],
      ["ゆうめいな ところ", k.place],
      ["たべもの", k.food],
      ["ひとこと", k.hito]
    ];
    const items = [];
    let raw = "";
    // こっき(4:3)
    const fw = 56, fh = fw * 0.75, fx = (LW - fw) / 2 + 2, fy = 3;
    items.push({ t: "image", href: FLAG[k.code], x: fx, y: fy, w: fw, h: fh });
    raw += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="none" stroke="#888" stroke-width="0.3"/>`;
    // ちず(くにを はいいろに ぬって ★)
    const m = worldMap({ w: LW - 4, countries: [[k.map, "★", OFF[k.code]]] });
    const mx = 3, my = fy + fh + 4;
    raw += `<g transform="translate(${mx},${my})">${m.items[0].svg}</g>`;
    for (const it of m.items.slice(1)) items.push({ ...it, x: it.x + mx, y: it.y + my });
    items.push(T(mx + 1, my + m.h + 3.8, "★…この くにの ばしょ", 3, { anchor: "start", color: "#555" }));
    const H = Math.max(rows.length * RH + 4, my + m.h + 6);
    raw = `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="2.5" fill="#fffdf3" stroke="#c9a227" stroke-width="0.6"/>` + raw;
    // ひょう
    rows.forEach(([lab, val, big], i) => {
      const y = 2 + i * RH;
      raw += `<rect x="${RX}" y="${y}" width="${LBL}" height="${RH}" fill="#fbeec2" stroke="#b08d1e" stroke-width="0.3"/>`;
      raw += `<rect x="${RX + LBL}" y="${y}" width="${RW - LBL}" height="${RH}" fill="#fff" stroke="#b08d1e" stroke-width="0.3"/>`;
      items.push(T(RX + LBL / 2, y + RH / 2 + 1.1, lab, fitSize(lab, LBL - 2.5, 3.6), { bold: true }));
      const room = RW - LBL - 4, cx = RX + LBL + 2.5, max = big ? 5.6 : 4.6;
      if (fitSize(val, room, max) >= 3.6) {
        const sz = fitSize(val, room, max);
        items.push(T(cx, y + RH / 2 + sz * 0.36, val, sz, { anchor: "start", bold: !!big }));
      } else {
        const [a, b] = split2(val), sz = Math.min(3.8, fitSize(a, room, 3.8), fitSize(b, room, 3.8));
        items.push(T(cx, y + RH / 2 - 0.6, a, sz, { anchor: "start" }), T(cx, y + RH / 2 + sz - 0.2, b, sz, { anchor: "start" }));
      }
    });
    return { type: "draw", w: W, h: H, scaleK: 1, items: [{ t: "raw", svg: raw }, ...items] };
  }

  // ===== もんだい =====
  // [もんだい, こたえ]
  const Q = {
    cap: (k) => ["この くにの しゅとは どこですか。", k.cap],
    shu: (k) => ["この くには、どこに ありますか。", k.shu],
    kotoba: (k) => ["この くにで はなされて いる ことばは なんですか。", k.kotoba],
    hello: (k) => ["この くにの ことばで「こんにちは」は なんと いいますか。", k.hello],
    place: (k) => ["この くにの ゆうめいな ところは どこですか。", k.place],
    food: (k) => ["この くにの ゆうめいな たべものは なんですか。", k.food]
  };
  const KEYS = Object.keys(Q);
  const poolOf = (lv) => INFO.filter((k) => k.lv <= Math.max(1, lv)).map((k) => k.code);
  // カードと くらべて ○か ×(×は ほかの くにの ことに いれかえる)
  function tf(rng, k, ok) {
    if (ok) return [`「${k.hito}」。カードと あって いれば ○、ちがえば ×を かきましょう。`, "○"];
    const o = rng.pick(INFO.filter((x) => x.code !== k.code && x.food !== k.food));
    return [`「この くにの ゆうめいな たべものは ${o.food}」。カードと あって いれば ○、ちがえば ×を かきましょう。`, "×"];
  }

  const kuniFig = figs("e2.kuniJoho", [1, 2, 3].map((lv) => ({ lv, make: (rng, p) => {
    const code = p.kuni && BY[p.kuni] ? p.kuni : rng.pick(poolOf(lv === 3 ? 2 : lv));
    const k = BY[code];
    let keys, text = "カードを よんで、もんだいに こたえましょう。";
    if (lv === 1) {
      keys = rng.shuffle(["cap", "food", "place", "hello"]).slice(0, 3);
      // 〔ことば〕(こたえ + ほかの くにの ことば 2つ)
      const o = rng.pick(INFO.filter((x) => x.code !== code));
      const words = rng.shuffle([...keys.map((q) => Q[q](k)[1]), ...rng.shuffle(keys.map((q) => Q[q](o)[1]).filter((w) => !keys.some((q) => Q[q](k)[1] === w))).slice(0, 2)]);
      text = "カードを よんで、こたえを 〔ことば〕から えらんで かきましょう。[[br]]〔ことば〕" + words.join(" ／ ");
    } else if (lv === 2) keys = rng.shuffle(KEYS.slice()).slice(0, 5);
    else keys = rng.shuffle(KEYS.slice()).slice(0, 4);
    const qs = keys.map((q) => Q[q](k));
    if (lv === 3) qs.push(...rng.shuffle([tf(rng, k, true), tf(rng, k, false)]));
    return { fig: card(k), text, qs, key: `${lv}${code}:${keys.join()}`, side: false };
  } })), { vary: false });
  // カードを 文より 上に 出す(上に じょうほう、下で こたえる)
  const gen0 = kuniFig.generate;
  kuniFig.generate = function (rng, p, ctx) { return { ...gen0.call(this, rng, p, ctx), figTop: true }; };
  // くにを えらぶ(おまかせ = ★に あわせて えらぶ)。s1saki.js の 小単元で つかう
  KUNI_JOHO_OPT = [{ key: "kuni", label: "くに", choices: [["auto", "おまかせ"], ...INFO.slice().sort((a, b) => a.no - b.no).map((k) => [k.code, k.name])] }];
  return [kuniFig];
})();
