// このファイルは tools/rika/annotate.js が content/s3zcard.js から作ったもの。直すときは content/s3zcard.js を直して作りなおす。
// {地図|ちず}{記号|きごう}カード(小3・特別支援の 中学部1段階)
// ちびむすドリルの「地図記号 学習カード」「地図記号かるた」に ならって(形だけ。絵や 文は 写さない):
// 1まいに 10まい(2れつ × 5だん)。左が 地図記号(おもて)、右が 名前と もとに なった もの(うら)。
// ふとい 線で 切りとり、まんなかの 点線で 山おりして はる。かるたや フラッシュカードにも つかえる
var s3zcard = (() => {
  const { T, LV } = RK;
  const { SYM_NAMES, sym, symFrom } = SD;
  const PER = 10, CW = 84, CH = 42;
  const ALL = SYM_NAMES.slice();
  // 文字数は ふりがなの 方で 数える(まだ ならって いない 漢字は ひらがなで 出るので、ながい 方に あわせる)
  const plain = (s) => String(s).replace(/\{([^{}|]+)\|([^{}]*)\}/g, (m, k, r) => (r.length > k.length ? r : k));
  const fit = (s, room, max) => Math.min(max, room / Math.max(1, [...plain(s)].length));
  // もとに なった もの:ながいときは 2行に(「の」の あとか まんなかで わける)
  function lines2(s, room) {
    if (fit(s, room, 3) >= 2.6) return [s];
    const segs = String(s).split(/(\{[^{}|]+\|[^{}]*\}|.)/).filter(Boolean);
    const total = [...plain(s)].length;
    let best = 0, bestD = 1e9, n = 0;
    segs.forEach((g, i) => {
      n += [...plain(g)].length;
      const d = Math.abs(n - total / 2) - (/^[のを(]$/.test(plain(g)) || /^\(/.test(plain(segs[i + 1] || "")) ? 1.5 : 0);
      if (i < segs.length - 1 && d < bestD) { bestD = d; best = i + 1; }
    });
    return [segs.slice(0, best).join(""), segs.slice(best).join("")];
  }
  function cardBack(name, no, x, y) {
    const out = [], cx = x + CW * 0.75, room = CW / 2 - 6;
    out.push(T(x + CW / 2 + 2.5, y + 5.2, String(no), 2.8, { anchor: "start", bold: true, color: "#777" }));
    const sz = fit(name, room, 6.2);
    out.push(T(cx, y + 15.5 + sz * 0.35, name, sz, { bold: true }));
    const from = symFrom(name);
    if (from) {
      out.push({ t: "raw", svg: `<line x1="${x + CW / 2 + 4}" y1="${y + 24}" x2="${x + CW - 4}" y2="${y + 24}" stroke="#bbb" stroke-width="0.25"/>` });
      out.push(T(cx, y + 28.4, "もとに なった もの", 2.3, { color: "#777" }));
      const ls = lines2(from, room);
      const fs = Math.min(3, ...ls.map((l) => fit(l, room, 3)));
      ls.forEach((l, i) => out.push(T(cx, y + 33.4 + i * (fs + 1.2), l, fs)));
    }
    return out;
  }
  function cardSheet(list, start) {
    let raw = "";
    const items = [];
    list.forEach((name, i) => {
      const x = 1 + (i % 2) * CW, y = 1 + Math.floor(i / 2) * CH;
      raw += `<rect x="${x}" y="${y}" width="${CW}" height="${CH}" fill="none" stroke="#000" stroke-width="0.4"/>`;
      raw += `<line x1="${x + CW / 2}" y1="${y + 1.5}" x2="${x + CW / 2}" y2="${y + CH - 1.5}" stroke="#666" stroke-width="0.35" stroke-dasharray="1.6 1.2"/>`;
      // おもて:地図記号を 大きく(わくの 中に)
      const S = 30, fx = x + (CW / 2 - S) / 2, fy = y + (CH - S) / 2;
      raw += `<rect x="${fx}" y="${fy}" width="${S}" height="${S}" rx="2" fill="none" stroke="#7aa" stroke-width="0.35"/>`;
      raw += sym(name, fx + S / 2, fy + S / 2, S * 0.74);
      items.push(...cardBack(name, start + i + 1, x, y));
    });
    const rows = Math.ceil(list.length / 2);
    return { type: "draw", w: CW * 2 + 2, h: rows * CH + 2, scaleK: 1, items: [{ t: "raw", svg: raw }, ...items] };
  }
  const symCard = {
    id: "e3.symCard",
    instruction: null,
    defaults: { max: 1 },
    levels: LV,
    generate(rng, p, ctx) {
      const from = Math.max(1, (ctx && ctx.from) || 1), idx = ctx && Number.isInteger(ctx.index) ? ctx.index : 0;
      const start = (from - 1 + idx * PER) % ALL.length;
      const list = ALL.slice(start, start + PER);
      const round = Math.floor((from - 1 + idx * PER) / ALL.length);
      return {
        key: `e3.symCard:${start}#${round}`,
        text: `ふとい {線|せん}で {切|き}りとり、{点線|てんせん}で {山|やま}おりして、のりで はりましょう。[[br]]{記号|きごう}を {見|み}せて、{名前|なまえ}を あてっこ しよう。かるたにも なります。(${start + 1}〜${start + list.length}{番|ばん})`,
        figure: cardSheet(list, start),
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
  return [symCard];
})();
// 3年の さいごに「地図記号カードを作ろう」(1まいに 10まい。「はじめの 番号」と まい数を えらぶ)
(() => {
  const u = RK.grade(3, "", [["e3-09", "{地図|ちず}{記号|きごう}カードを{作|つく}ろう", "{地理|ちり}", [["{地図|ちず}{記号|きごう}カード", "e3.symCard", "f", { kinds: ["figure"] }]]]]).units[0];
  const n = SD.SYM_NAMES.length;
  e3Grade.units.push({ ...u, order: e3Grade.units.length + 1, per: 10, starts: Array.from({ length: Math.ceil(n / 10) }, (_, i) => 1 + i * 10), defaultCount: Math.ceil(n / 10), perMax: n, fromLabel: "はじめの ばんごう" });
})();
