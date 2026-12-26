# 引き継ぎメモ(ほかの会話で続きをするとき)

この会話をはじめたら、まずこのファイルを読んでください。作っている人は 落合聡一(小学校・特別支援学校の先生)。返事はやさしい日本語で、短めに。

## 1. これは何か
- 1ファイルで動く社会プリントのアプリ「社会プリント」(第1版 2026-11-11、第2版 2026-11-26 でホームを算数プリントと同じ形に)。理科プリント(iamochiai-collab/Science-worksheet-generator)をもとに作った
- GitHub: `iamochiai-collab/Social-worksheet-generator`(main の `/docs` を Pages で公開。https://iamochiai-collab.github.io/Social-worksheet-generator/)
- ポータル「メガネプリント教材庫」(iamochiai-collab/megane-print)の 社会(黄色)からリンクしている

## 2. しくみ
- 問題は `content/*.js` にふつうの日本語で書く → `node tools/rika/annotate.js` で ふりがなをつけて `src/generators/<名前>/part1.js` へ → `python3 tools/build.py`
  - ファイル名の順に読みこむので、`r0lib`(RK) → `s00map`(地図データ) → `s0lib2`(SD) → 各学年 の順になるように名前をつける
  - `content/r0lib.js` … `RK`(bank・figs・calc・quiz・grade・図の道具)。理科のものに社会用の「○でかこむ」問題と `RK.quiz`(一問一答)を足した
  - `content/s0lib2.js` … `SD`。地図記号(`sym`・`symRow`)、8方位(`compass`)、日本地図(`jpMap`・`regionMap`)、世界地図(`worldMap`)、雨温図(`climates`)、グラフ(`barH`・`lineYears`)、三権分立(`sanken`)、需要と供給、人口ピラミッド、町の地図(`townMap`)、等高線
  - `src/generators/s00map/part1.js` … `tools/shakai/makemap.js` が作る地図データ(手で直さない。annotate もしない)
  - 学年: 1・2 = さきどり社会(`s1saki.js`、id は e1・e2)、3〜6 = 小学校(`s3`〜`s6`、e3〜e6)、7 = 中学 地理(`sct`、ct)、8 = 中学 歴史(`srk`、rk)、9 = 中学 公民(`skm`、km)、21〜27 = 特別支援の段階(`szstage.js`)
  - 年表のできごと `HIST` は `s6.js`(中学歴史でも使う)
  - せかいの こっき(2026-12-19、ちびむす「国旗カード カタカナ版」にならう):国の一覧 `content/s0kuni.js`(197か国・五十音順・番号=カードの番号)、国旗の絵 `src/generators/s00flag`(`node tools/shakai/makeflags.js` で作る。flag-icons の 4:3。大きい SVG は WebP に)、問題 `content/s1kokki.js`
    - e2-05 せかいの こっき(こっきクイズ・こっきの はなし・くにと しゅと)、e2-06 こっきカード(1まい10か国、切って やまおり。`per: 10`・`starts`・`perMax: 197`・`fromLabel` で「はじめの ばんごう」と まいすうを えらぶ。template の変更は `tools/shakai/patch_kokki.py`)
    - 特別支援:小学部3段階に 2つとも、中学部2段階に 国旗カード
  - せかいの くにを しろう(2026-12-19):`content/s1kunijoho.js`。上に くにの じょうほうカード(こっき・ちず・しゅと・ある ところ・ことば・こんにちは・ゆうめいな ところ・たべもの・ひとこと)、下の もんだいは カードを よめば こたえられる
    - e2-07(小単元「くにの じょうほうを よもう」)。197か国(こっきカードと おなじ)。じょうほうは ファイルの INFO(1行1か国、たしかで ない ところは からに する → カードにも もんだいにも 出ない)。小単元の 設定「くに」で 国を えらべる(おまかせ = ★☆☆ よく しられた 15か国、★★☆ 40か国くらい、★★★ ぜんぶ)
    - 地図の ★の いち・ぬる かたち・となりの くには `node tools/shakai/makekuni.js` で `src/generators/s00kmap` に 作る(world-atlas。i18n-iso-countries で コードを あわせる。海外領土の となりは のぞく)
    - ★☆☆ 3もん(〔ことば〕から えらぶ)、★★☆ 5もん、★★★ 4もん + カードと あうか ○×
    - 特別支援:小学部3段階・中学部2段階にも
    - カードを 文より 上に 出すのは `figTop: true`(template の 変更は `tools/shakai/patch_kunijoho.py`)
- 問題の書き方(bank): 1行1問 `むずかしさ|問い|答え`
  - `（　　　）` は答えの四角、`=正しい|ちがう|…` はえらぶ、`>1番目|2番目|…` はならべる
  - `2|〜（　　　）〜（　　　）〜|答え1|答え2|-まぎらわしいことば` は〔ことば〕からえらぶ穴うめ
  - `1|?文|○` は○×、`2|!指示文|もの=○|もの=×|…` はいくつかに○×
  - `2|@〜［正しい*・ちがう］〜。|` は正しいほうを○でかこむ(* が正しいほう。答えの四角はつけない)
- 図の中のことばは `T(x, y, ことば)` で書く(SVG に日本語を直接書かない)。名前で引く表(SYM・CLIMATE・地図の国名)は、ふりがなつきの名前でも引けるように noRuby している
- 読みのまちがい(人名・地名)は `tools/rika/yomi.txt` に `ことば={漢字|かな}` で足す。`tools/rika/yomi-report.txt` に読みの一覧が出る
- template.html の社会用の変更は `tools/shakai/patch_template.py` にまとめてある
- ホーム(2026-11-26):算数プリントの新しいホーム(ロゴ・3つのタブ・お気に入り・あたらしくなったこと・カードの見本・ページボタン・うごく UI・おしらせポップアップ)を入れた
  - やりかた:算数の template(新しいホームの前 = `ffdb9ed^`)を base、社会の template を ours、算数の最新を theirs にして `git merge-file` → ぶつかった所を手で直す → `tools/shakai/patch_ui.py`(分野べつ・CHANGES・字の書きかえ)
  - `assets/ui/`:logo(社会プリント)・タブの絵・bell・new は算数から。分野べつの絵(dm_*)は assets/pic から。how_fav1〜3 は `tools/shakai/favslides.js` でスマホ画面から作った
  - 分野べつ = 特別支援の内容 ア〜カ(社会参加ときまり・公共施設と制度・地域の安全・産業と生活・我が国の地理や歴史・外国の様子)。単元の `domain` に「ア 社会参加ときまり」のように書く
  - あたらしくなったこと = template の `CHANGES`(上ほど新しい、10こまで)。おしらせ = `NOTICE`(id と until と #noticeDlg の中身)

- ちびむすドリルと 見くらべて(2026-12-20、`tools/shakai/patch_nodup.py`。算数の template を 入れなおしたら もう一度 あてる):
  - 1まいの プリントに 同じ問題を 2回 出さない(もとの 問題が 同じかを key の「#数」を とって みる)。ちがう 問題が なくなったら くり返さずに 止める(小単元だけの プリントと 単元まとめテストは、点数や 数を そろえるため いままでどおり となりを さけて くり返す)
  - 「下が あいたら ふやす」は 問題が ふえなく なったら 止める
  - となりの 問題と 同じ 絵(item-pic)は 出さない(はじめの 1つだけ)
  - (左下の 学年と 教科は 12/20 に 入れたが、ユーザーの ねがいで すぐ とりやめた。紙に 学年を 書かない)
  - 地図記号カード(`content/s3zcard.js`、3年 e3-09。中学部1段階にも):ちびむすの「地図記号 学習カード・かるた」に ならって、こっきカードと 同じ 形(1まい10まい、左に 記号・右に 名前と もとに なった もの)。27こ・3まい

- 余白(2026-12-20、`tools/shakai/patch_margin.py`):紙の まわりの 余白 `--margin` を 14mm → 11mm(ちびむすは 9〜10mm)。カード(`cards`)だけの プリントは 答えの ページと QR を つけない

- 写真の プリント(2026-12-26、`tools/shakai/patch_photo.py`):教材庫の「歴史の写真さがし」(megane-print/shashin)を 小6・中学歴史の 単元の「なんの写真？」と「写真で まなぶ 歴史」カードから ひらく。写真(Wikimedia Commons を その場で 読む)と 問題は むこうに ある。時代の 番号は `PHOTO_UNITS`。ネットが ないと 使えない

## 3. 検査(変えたら必ず)
```sh
node tools/rika/annotate.js && python3 tools/build.py
node tools/rika/check.js build/test.html 150          # problems 0
node tools/test/layout.js docs/index.html 結果.json 1,2,3,4,5   # fails 0・overflow 0
node tools/test/layout.js docs/index.html 結果.json 6,7,8,9
node tools/test/layout.js docs/index.html 結果.json 21,22,23,24,25,26,27
node tools/test/firstopen.js docs/index.html
node tools/test/overlap.js docs/index.html 結果.json 4      # 算数からもらった見た目の検査
```

## 4. 先生の希望(算数・理科プリントと同じ)
- 1ページの形はすらすらぷりんと風。問題は少なめ・大きめ
- ほかの無料プリント(ちびむすドリル・すたぺんドリル・いちごドリル など)の形をまねる。1・2年はちびむす「さきどり社会」の形
- 特別支援: 段階名をプリントに書かない
- 前の版は消さない(大きく変えるときはブランチで保存)

## 5. まだやっていないこと(案)
- (済)キャラクターは社会用(黄色・頭に地球儀・胸に地球のマーク)。ChatGPT で作った6まい(guide・banzai・cheer・maru・think・idea)
- 教科書会社ごとの単元の順(メニューの「教科書の順」。`PUB_ORDER` を作れば出る)
- 歴史の資料(人物の絵・文化財の写真)、地形図の読み取りの問題をふやす
