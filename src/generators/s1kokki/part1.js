// このファイルは tools/rika/annotate.js が content/s1kokki.js から作ったもの。直すときは content/s1kokki.js を直して作りなおす。
// せかいの こっき(小2 さきどり社会・特別支援)
// ちびむすドリル「国旗カード(カタカナ版)」にならって:197か国の 国旗カード(切って おって はる)と、国旗クイズ
var s1kokki = (() => {
  const { bank, figs, quiz, T, LET, LV } = RK;
  const K = (c) => KUNI_BY[c];
  // よく 知られて いる 国(★☆☆)、すこし ふやした 国(★★☆)。★★★は 197か国 ぜんぶ
  const LV1 = "jp us gb fr de it cn kr ca br au in ru ch es eg th tr mx gr se ke ar nz".split(" ");
  const LV2 = LV1.concat("vn ph id sg my sa nl be pt no fi dk pl ua za ng gh pe cl co cu jm mn kp np ir ie at".split(" "));
  const poolOf = (max) => (max >= 3 ? KUNI.map((k) => k.code) : max === 2 ? LV2 : LV1);

  // ===== 国旗の 絵(わくつき) =====
  const flagItems = (code, x, y, w) => {
    const h = w * 0.75;
    return [
      { t: "image", href: FLAG[code], x, y, w, h },
      { t: "raw", svg: `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#888" stroke-width="0.3"/>` }
    ];
  };
  // ならべた 国旗の 下に ア・イ…
  const flagRow = (codes, w = 34, gap = 7) => {
    const items = [];
    codes.forEach((c, i) => {
      const x = 2 + i * (w + gap);
      items.push(...flagItems(c, x, 2, w), T(x + w / 2, w * 0.75 + 9, LET[i], 4.4, { bold: true }));
    });
    return { type: "draw", w: 4 + codes.length * (w + gap) - gap, h: w * 0.75 + 12, scaleK: 1.05, items };
  };

  // ===== 国旗カード:1まいに 10まい(2れつ × 5だん)。左が 国旗(おもて)、右が 国の名前(うら) =====
  // まんなかの 点線で やまおりして はりあわせる。たてに おるので、よこに めくると 名前が まっすぐ 読める
  const PER = 10, CW = 84, CH = 42;
  const fitSize = (s, room, max) => Math.min(max, room / Math.max(1, [...s].length));
  function cardBack(k, x, y) {
    const out = [], cx = x + CW * 0.75, room = CW / 2 - 5;
    out.push(T(x + CW / 2 + 2.5, y + 5.2, String(k.no), 2.8, { anchor: "start", bold: true, color: "#777" }));
    out.push(T(x + CW - 2.5, y + 5.2, k.shu, 2.5, { anchor: "end", color: "#777" }));
    // ながい 名前は 2行に(「・」か、カタカナと ひらがなの さかいめで わける)
    let parts = [k.name];
    if (fitSize(k.name, room, 6.2) < 3.9) {
      const a = [...k.name], cut = [];
      a.forEach((ch, i) => { if (i > 0 && (a[i - 1] === "・" || /[ぁ-ゖ]/.test(ch) !== /[ぁ-ゖ]/.test(a[i - 1]))) cut.push(i); });
      const at = cut.length ? cut.reduce((b, i) => (Math.abs(i - a.length / 2) < Math.abs(b - a.length / 2) ? i : b)) : Math.ceil(a.length / 2);
      parts = [a.slice(0, at).join(""), a.slice(at).join("")];
    }
    if (parts.length === 2) {
      const sz = Math.min(5, ...parts.map((s) => fitSize(s, room, 5)));
      out.push(T(cx, y + 13.6 + sz * 0.35, parts[0], sz, { bold: true }), T(cx, y + 13.6 + sz * 1.6, parts[1], sz, { bold: true }));
    } else {
      const sz = fitSize(k.name, room, 6.2);
      out.push(T(cx, y + 17.5 + sz * 0.35, k.name, sz, { bold: true }));
    }
    out.push({ t: "raw", svg: `<line x1="${x + CW / 2 + 4}" y1="${y + 27}" x2="${x + CW - 4}" y2="${y + 27}" stroke="#bbb" stroke-width="0.25"/>` });
    out.push(T(cx, y + 31.6, "しゅと", 2.4, { color: "#777" }));
    out.push(T(cx, y + 37.2, k.cap, fitSize(k.cap, room, 3.6)));
    return out;
  }
  function cardSheet(list) {
    const items = [];
    let raw = "";
    list.forEach((k, i) => {
      const x = 1 + (i % 2) * CW, y = 1 + Math.floor(i / 2) * CH;
      raw += `<rect x="${x}" y="${y}" width="${CW}" height="${CH}" fill="none" stroke="#000" stroke-width="0.4"/>`;
      raw += `<line x1="${x + CW / 2}" y1="${y + 1.5}" x2="${x + CW / 2}" y2="${y + CH - 1.5}" stroke="#666" stroke-width="0.35" stroke-dasharray="1.6 1.2"/>`;
      items.push(...flagItems(k.code, x + 2.5, y + (CH - 27.75) / 2, 37), ...cardBack(k, x, y));
    });
    const rows = Math.ceil(list.length / 2);
    return { type: "draw", w: CW * 2 + 2, h: rows * CH + 2, scaleK: 1, items: [{ t: "raw", svg: raw }, ...items] };
  }
  const kokkiCard = {
    id: "e2.kokkiCard",
    instruction: null,
    defaults: { max: 1 },
    levels: LV,
    generate(rng, p, ctx) {
      const from = Math.max(1, (ctx && ctx.from) || 1), idx = (ctx && Number.isInteger(ctx.index)) ? ctx.index : 0;
      const start = (from - 1 + idx * PER) % KUNI.length;
      const list = KUNI.slice(start, start + PER);
      const round = Math.floor((from - 1 + idx * PER) / KUNI.length);
      return {
        key: `e2.kokkiCard:${start}#${round}`,
        text: `ふとい せんで きりとり、てんせんで やまおりして、のりで はろう。[[br]]こっきを みせて、くにの なまえを あてっこ しよう。(${list[0].no}〜${list[list.length - 1].no}ばん)`,
        figure: cardSheet(list),
        // カードなので 答えは ない(cards:検査で 答えが ないと しない)
        answer: { display: "" },
        cards: true,
        workspace: { type: "none" },
        noAnswerBox: true,
        side: false,
        meta: {}
      };
    }
  };

  // ===== 国旗クイズ =====
  const kokkiFig = figs("e2.kokkiFig", [
    // こっきを みて、なまえを えらぶ(★☆☆ 3つ、★★☆ 4つ)
    ...[1, 2].map((lv) => ({ lv, make: (rng) => {
      const n = lv === 1 ? 3 : 4, pick = rng.shuffle(poolOf(lv).slice()).slice(0, n);
      return {
        fig: flagRow(pick, lv === 1 ? 40 : 34),
        text: "こっきを みて、くにの なまえを 〔ことば〕から えらんで かきましょう。[[br]]〔ことば〕" + rng.shuffle(pick.map((c) => K(c).name)).join("・"),
        qs: pick.map((c, i) => [LET[i], K(c).name]),
        key: `n${lv}` + pick.join(),
        side: false
      };
    } })),
    // くにの なまえを みて、こっきを えらぶ
    ...[1, 2, 3].map((lv) => ({ lv, make: (rng) => {
      const pick = rng.shuffle(poolOf(lv).slice()).slice(0, 4), ok = rng.int(0, 3);
      return {
        fig: flagRow(pick, 34),
        text: "こっきを みて こたえましょう。",
        qs: [[`${K(pick[ok]).name}の こっきは どれですか。きごうで こたえましょう。`, LET[ok]]],
        key: `f${lv}` + pick.join() + ok,
        side: false
      };
    } })),
    // ★★★ ことばの ヒントなしで なまえを かく
    { lv: 3, make: (rng) => {
      const pick = rng.shuffle(poolOf(2).slice()).slice(0, 3);
      return {
        fig: flagRow(pick, 40),
        text: "どこの くにの こっきですか。くにの なまえを かきましょう。",
        qs: pick.map((c, i) => [LET[i], K(c).name]),
        key: "w" + pick.join(),
        side: false
      };
    } }
  ]);

  const kokki = bank("e2.kokki", `
1|にほんの こっきは なんと よばれて いますか。|=ひのまる|ほしじょうき|ユニオンジャック
1|くにを あらわす はたを なんと いいますか。|=こっき|こいのぼり|ふうせん
1|にほんの こっきの まるは なにいろですか。|=あか|あお|きいろ
2|アメリカの こっきは なんと よばれて いますか。|=ほしじょうき|ひのまる|さんしょくき
2|イギリスの こっきは なんと よばれて いますか。|=ユニオンジャック|ほしじょうき|ひのまる
2|せかいには くにが およそ いくつ ありますか。|=200|20|2000
1|にほんの こっきは、しろい ぬのに （　　　）い まるが ひとつ あります。|あか|-あお|-みどり
2|@オリンピックの ひょうしょうしきでは、メダルを とった くにの ［こっき*・こいのぼり］が あがる。|
2|@ほかの くにの こっきも、じぶんの くにの こっきと おなじように ［たいせつに する*・ふみつけて よい］。|
1|?こっきは くにを あらわす はたである。|○
1|?にほんの こっきの まるは あおい。|×
2|?せかいの くにには、それぞれ ちがう こっきが ある。|○
2|?ほかの くにの こっきは、そまつに あつかって よい。|×
2|!ただしい ことには ○、まちがって いる ことには ×を かきましょう。|にほんの こっきは ひのまる=○|こっきは くにを あらわす=○|アメリカの こっきは ひのまる=×|こっきは たいせつに あつかう=○
3|しって いる がいこくの くにの なまえを 1つ かきましょう。|({例|れい}) アメリカ
`);

  // くにと しゅと(一問一答)
  const SHUTO1 = "jp us gb fr de it cn kr ca br au in ru eg th".split(" ");
  const SHUTO2 = LV2.filter((c) => !SHUTO1.includes(c) && K(c).cap !== K(c).name);
  const shuto = quiz("e2.shuto", [
    ...SHUTO1.map((c) => [`${K(c).name}の しゅとは どこ。`, K(c).cap, 1]),
    ...SHUTO2.map((c) => [`${K(c).name}の しゅとは どこ。`, K(c).cap, 2]),
    ...KUNI.filter((k) => !LV2.includes(k.code) && k.cap !== k.name).map((k) => [`${k.name}の しゅとは どこ。`, k.cap, 3])
  ]);
  return [kokkiCard, kokkiFig, kokki, shuto];
})();
