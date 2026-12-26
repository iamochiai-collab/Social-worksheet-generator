# 写真のプリント(2026-12-26):教材庫の「歴史の写真さがし」(megane-print/shashin)を、社会プリントの 単元から ひらく。
#  - 小6・中学歴史の 幕末からあとの 単元に「なんの写真？」ボタン(その 時代の 問題で ひらく)
#  - 小6・中学歴史・特別支援の 日本の歴史(近世〜現代)が ある 段階の さいごに「写真で まなぶ 歴史」カード
#  - さがす・あたらしく なったこと からも ひらける
# 写真と 問題は むこうの ページに ある(直すのは megane-print/shashin-src)。?from=shakai で「社会プリントにもどる」が出る
# 算数の template を 入れなおしたら もう一度 あてる:  python3 tools/shakai/patch_photo.py
import pathlib, sys
p = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'src/template.html')
s = p.read_text(encoding='utf-8')
def R(a, b):
    global s
    if b in s:
        return
    assert s.count(a) == 1, (s.count(a), a[:90])
    s = s.replace(a, b)
R('.uk.k-test { background: #fff;', '''a.uk { display: inline-block; text-decoration: none; }
.uk.k-photo { background: #fff8e0; border-color: #8a6a00; color: #6b5200; font-weight: bold; }
.uk.k-photo:hover, .uk.k-photo:focus-visible { background: #735600; color: #fff; }
body[data-mode="tablet"] .k-photo, body[data-mode="tablet"] .ucard.photo { display: none; }
.uk.k-test { background: #fff;''')
R('  function renderHome() {\n    renderNews();', '''  // ===== 写真の プリント(教材庫の「歴史の写真さがし」を ひらく) =====
  // 単元 → [時代の 番号(むこうの ERAS), 地域, 1=できごとの 一らんを ひらく(「先に写真を確認」の できごとしか ない ところ)]
  var PHOTO_UNITS = { "e6-12": [0, "日本"], "e6-13": [1, "日本", 1], "e6-14": [3, "日本"], "e6-15": [4, "日本"], "rk-12": [0, ""], "rk-13": [0, ""], "rk-14": [1, ""], "rk-15": [2, ""], "rk-16": [3, ""], "rk-17": [4, ""] };
  var photoUrl = (make, era, area) => "https://iamochiai-collab.github.io/megane-print/shashin/?from=shakai" + (make ? "&make=quiz" : "") + (era != null ? `&era=${era}` : "") + (area ? `&area=${encodeURIComponent(area)}` : "");
  var photoBtn = (u2) => {
    const x = PHOTO_UNITS[u2.id];
    return x ? `<a class="uk k-photo" href="${photoUrl(x[2] ? 0 : 1, x[0], x[1])}" title="${x[2] ? "写真を えらんで、読みとる プリント" : "写真を 見て、なんの できごとかを あてる プリント"}">${x[2] ? "写真を 読みとる" : "なんの写真？"}</a>` : "";
  };
  var hasPhoto = (g3) => (GRADES[g3]?.units ?? []).some((u2) => PHOTO_UNITS[u2.id] || /^日本の歴史.*現代/.test(rubyBase(u2.name)));
  var photoCard = (g3, name) => `<div class="ucard photo">
        <div class="ucard-head"><span class="uno extra">写</span><span class="uname">${name || "写真で まなぶ 歴史"}</span></div>
        <div class="udomain">ペリー来航から 東日本大震災まで</div>
        <div class="ukinds"><a class="uk k-photo" href="${photoUrl(1, null, g3 === 8 ? "" : "日本")}">なんの写真だろう？</a><a class="uk k-photo" href="${photoUrl(0, null, g3 === 8 ? "" : "日本")}">写真を えらんで 読みとる</a></div>
      </div>`;
  function renderHome() {
    renderNews();''')
R('''${stageMode && k === "yoji" ? "えのプリント" : KIND_SHORT[k]}</button>`).join("") : '<span class="soon">準備中</span>'}</div>''', '''${stageMode && k === "yoji" ? "えのプリント" : KIND_SHORT[k]}</button>`).join("") + photoBtn(u2) : '<span class="soon">準備中</span>'}</div>''')
R('''      </div>`;
    }).join("");
    if (homeDomain) renderDomain();''', '''      </div>`;
    }).join("") + (hasPhoto(homeGrade) ? photoCard(homeGrade) : "");
    if (homeDomain) renderDomain();''')
R('''    hits.sort((a, b) => b.nameHit - a.nameHit);''', '''    hits.sort((a, b) => b.nameHit - a.nameHit);
    // 写真の プリント(単元では ないので べつに さがす)
    const photoHay = hay("写真で まなぶ 歴史 なんの写真だろう 写真を えらんで 読みとる しゃしん れきし クイズ 資料");
    const photoHit = appMode !== "tablet" && words.every((w) => altsQ(w).some((a) => photoHay.includes(a)));''')
R('${hits.length ? `${hits.length}この単元が見つかりました', '${hits.length || photoHit ? `${hits.length + (photoHit ? 1 : 0)}この単元が見つかりました')
R('<div class="home-units">${hits.slice(0, MAX)', '<div class="home-units">${photoHit ? photoCard(homeGrade, markHit("写真で まなぶ 歴史", words)) : ""}${hits.slice(0, MAX)')
R('  var CHANGES = [\n', '''  var CHANGES = [
    { d: "26/12/26", t: "写真で まなぶ 歴史:写真を 見て、なんの できごとかを あてる「なんの写真だろう？」と、写真を 読みとる プリント。小6・中学歴史の 幕末からあとの 単元の「なんの写真？」からも 作れます", tag: "写真", photo: 1 },
''')
R('      const link = c.domain || u2;', '      const link = c.domain || u2 || c.photo;')
R('${c.domain ? "ひらく" : "つくる"} ›', '${c.domain || c.photo ? "ひらく" : "つくる"} ›')
R('  function goChange(c) {\n', '''  function goChange(c) {
    if (c.photo) {
      location.href = photoUrl(1);
      return;
    }
''')
p.write_text(s, encoding='utf-8')
print('ok')
