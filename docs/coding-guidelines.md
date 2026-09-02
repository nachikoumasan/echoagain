# ECHO_AGAIN コーディング規約・命名規則

このプロジェクトのファイル配置、命名、コードの書き方を定める。
新しいページ・スタイル・スクリプト・メディアを追加するときは、まずこの文書を参照する。

固有名詞の表記は `docs/terms.md`、プロジェクト全体の概要は `README.md` を参照。

---

## 0. 最優先の制約

**この3つは、ほかのすべての規約に優先する。**

| #       | 制約                                                                 | 理由                                                                                                                                                                                                       |
| ------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **C-1** | **`data/structure.json` に載せるページを増やさない**                 | ページカウンターとページ一覧の母数は `data/structure.json` の `pages` 件数（`kind: "include"` を除く。`data/meta.json` に `total` があればそちらが優先）。現在の正しい母数は20ページで、追加すると番号と母数が変わる |
| **C-2** | **`assets/js/core/` を編集しない**                                   | YACHO所有。publish時に上書きされる                                                                                                                                                                         |
| **C-3** | **`data-page-slug` と `data/structure.json` の `slug` を一致させる** | 不一致だとページ番号と訪問履歴が動かない                                                                                                                                                                   |

**C-1の帰結として、1つのHTMLに複数の画面を持たせる。** `?page=` クエリでビューを切り替える（`rezona_home.html`、`fvs_home.html`）。
**このため、自己参照リンク（同じHTMLの別ビューへのリンク）は正当な実装である。** 「リンクを押しても遷移しない」ように見えても、修正対象ではない。

**母数はHTMLファイル数から自動算出されない。** `assets/js/core/dataProvider.js` は `data/structure.json` の `pages` を読んで件数を返す。現在は `index.html` と `contents/` の19枚を合わせた全20ページを登録し、`#1`から`#20`まで連番で表示する。以下の10枚は探索内部ページだが、いずれもページカウンターとページ一覧の対象である。

```
fvs01_echo_subject.html / fvs02_subject_na0411.html / fvs03_lpcd.html
fvs04_rp18_observation.html / fvs05_audio_record.html / fvs06_tsugubito_plan.html
fvs07_rp01_creation.html / fvs08_safety_request.html / fvs09_system_manual.html
fvs10_system.html
```

**新規ページの判断はこうする。** 現在の20ページを増やさず、追加画面は原則として `?page=` のビューとして既存HTMLに足す。例外的に独立した探索用HTMLが必要な場合も `structure.json` には追加しない。どちらでもない「なんとなく分けたい」だけの分割はしない。

**C-3の帰結として、`data-page-slug` は事実上リネーム不可。** 変更する場合はHTMLと`structure.json`を同時に直す。`common.css`でslugを参照しているのは、現在は`ending_pv`のページカウンター位置指定だけなので、`ending_pv`を変更する場合に限り3箇所目として更新する。フッター配色は`--fiction-footer-bg` `--fiction-footer-fg` `--fiction-footer-border`で管理し、slugには依存しない。

---

## 1. ディレクトリ構成

```
echoagain/
  index.html            体験の起点。奈緒のブログ
  contents/             各サイトのHTML（19枚。すべてstructure.json登録済み）
  assets/
    css/                スタイルシート
    js/                 各サイトのスクリプト
      shared/           複数サイトで共有するユーティリティ
      core/             YACHOランタイム（編集禁止）
  media/                画像・音声
  data/                 structure.json ほか
  docs/                 この文書・用語集
```

**新しいディレクトリは作らない。** 分類したくなったら、まずファイル名の接頭辞で分ける。

---

## 2. サイト識別子

**すべてのファイル名・クラス名・変数名は、どのサイトのものかを先頭で示す。**

| 識別子      | サイト               | 主なファイル                                         |
| ----------- | -------------------- | ---------------------------------------------------- |
| `blog`      | 奈緒のブログ（起点） | `index.html` / `blog_*.css` / `blog_*.js`            |
| `websearch` | 検索エンジン         | `websearch_search.html` / `websearch_*.css` / `websearch_*.js` |
| `rezona`    | カラオケレゾナ       | `rezona_*.html` / `rezona_*.css` / `rezona_*.js`     |
| `fvs`       | 未来音声科学研究所   | `fvs_*.html` / `fvs_*.css` / `fvs_*.js`              |
| `nachiko`   | なちこ新譜告知       | `nachiko_new_release.*`                              |
| `ending`    | エンディングPV       | `ending_pv.*`                                        |
| `shared`    | 全サイト共通         | `common.css` / `shared/util.js`                      |

### レゾナ内の下位識別子

レゾナだけサイトが2つあるため、下位識別子を使う。

| 下位識別子 | 対象                                   | 備考                                             |
| ---------- | -------------------------------------- | ------------------------------------------------ |
| `official` | 公式サイト（rezona_home / rezona_cmp） |                                                  |
| `journal`  | スタッフブログ（rezona_staff.html）    | **HTMLだけ `staff`。C-1・C-3によりリネーム不可** |
| `chat`     | チャットウィジェット（3ページ共通）    |                                                  |
| `monitor`  | モニター応募フォーム（rezona_monitor_form.html） |                                                  |

**新規のCSS・JS・クラス名・変数名では `journal` を使う。`staff` は使わない。** `rezona_journal.css`と`rezona_journal.js`に残る`.staff-*`は既存HTML・JSと結び付いた例外であり、新規追加では踏襲しない。

---

## 3. ファイル命名規則

### 共通ルール

- **小文字・半角英数字・アンダースコア区切り**（`rezona_official_data.js`）
- ハイフン、大文字、スペース、日本語は使わない
- **`サイト識別子_役割` の順**。役割から書き始めない（`officialrezona.js` ✗）

### HTML

```
contents/<サイト識別子>_<ページ名>.html
```

**新規作成は原則しない（C-1）。** 既存HTMLに `?page=` のビューを足す。

### CSS

```
assets/css/<サイト識別子>_<役割>.css
```

| 役割            | 意味                 | 例                                  |
| --------------- | -------------------- | ----------------------------------- |
| `design_system` | そのサイトの共通部品 | `rezona_design_system.css`          |
| `tokens`        | 変数定義のみ         | `fvs_tokens.css`                    |
| （画面名）      | その画面固有         | `fvs00_not_found.css` `ending_pv.css` |

**`_style` は付けない。** `nao_style.css` `websearch_style.css` は既存の例外（後述）。

### JS

```
assets/js/<サイト識別子>_<役割>.js
assets/js/<サイト識別子>_<役割>_data.js    ← データのみのファイル
```

**データとロジックは必ず別ファイルにする。** これはこのプロジェクトの中心的な規約。

|          | 中身                         | 例                        |
| -------- | ---------------------------- | ------------------------- |
| ロジック | DOM操作・イベント・描画      | `rezona_official.js`      |
| データ   | 配列・オブジェクトの定義だけ | `rezona_official_data.js` |

**目安：1ファイル内のデータが30行を超えたら分離する。**

### media

```
media/<サイト識別子>_<用途>_<内容>[_<連番/日付>].<拡張子>
```

**メディアは `media/` 直下に置き、配下にフォルダーを作らない。** ファイル名はサイト識別子で始め、単語はアンダースコアで区切る。

| 用途     | 意味       | 例                           |
| -------- | ---------- | ---------------------------- |
| `icon`   | UIアイコン | `rezona_icon_time.svg`       |
| `logo`   | ロゴ       | `rezona_logo_main.png`       |
| `photo`  | 写真       | `fvs_photo_lab.jpg`          |
| `banner` | バナー     | `shared_banner_campaign.png` |
| `bg`     | 背景       |                              |
| `audio`  | 音声       |                              |

**アイコンはSVGを使う。** 過去にSVG→PNG変換を行った結果、53ファイル8KBが48ファイル185KB（23倍）になった経緯がある。24〜42pxで表示するものを192pxのラスタ画像にしない。

---

## 4. CSS規約

### クラス名

- **ハイフン区切りの小文字**（`.campaign-detail-banner`）
- アンダースコアは使わない
- **BEMの `__` は `assets/js/core/` 由来のものだけ**（`.page-list__item`）。こちらでは新規に使わない

### 状態クラス

**`is-` を接頭辞にする。** 要素の一時的な状態を表す。

```
.is-open  .is-hidden  .is-playing  .is-visited  .is-typing
```

**同じ `is-` クラスを別の意味で使わない。** 過去に、ナビの開閉とチャットの開閉が両方 `.is-open` で衝突した。用途が違うなら `.rez-chat-open` のように限定する。

要素が持つ性質は `has-` を使う（`.has-photo`）。

### CSS変数の接頭辞

**変数は必ず接頭辞を付ける。**

| 接頭辞                                   | スコープ     | 定義場所                                                                  |
| ---------------------------------------- | ------------ | ------------------------------------------------------------------------- |
| `--fiction-` `--ui-` `--font-` `--site-` | 全サイト共通 | `common.css`                                                              |
| `--rez-`                                 | レゾナ       | `rezona_design_system.css` / `rezona_official.css` / `rezona_journal.css` |
| `--fvs-`                                 | 研究所       | `fvs_tokens.css`                                                          |

**許可表にない接頭辞の変数を新設しない。** `--primary`のような無接頭辞名に加え、`--blog-*` `--search-*` `--rezona-*`など過去の独自接頭辞も既存例外として残っている。新規追加は上表の接頭辞を使う。

2026-08-19時点の実測：定義284種類のうち、許可接頭辞が148種類（`--fvs-*` 93、
`--rez-*` 41、`--fiction-*` 7、`--font-*` 3、`--ui-*` 3、`--site-*` 1）、規約外が136種類。
規約外の内訳は `--rezona-*` 31、`--search-*` 22、`--monitor-*` 20、`--nachiko-*` 16、
`--ending-*` 15、`--blog-*` 13、`--ex-*` 9、その他。完全な無接頭辞は `--accent` `--border`
`--text`（すべて `nao_style.css`）の3種類まで減った。この数値は整理に伴い変動するため、
点検時は再集計する。

集計コマンド：

```
grep -oh -- '--[A-Za-z0-9_-]*[[:space:]]*:' assets/css/*.css | sed 's/[[:space:]]*:$//' | sort -u
```

### 「形は1つ、差は変数」

**同じ見た目の部品を2箇所に書かない。** 形をベースファイルに1回だけ書き、サイトごとの違いは変数で与える。

```css
/* rezona_design_system.css — 形の定義は1回だけ */
.button {
  border-radius: var(--rez-btn-radius);
  color: var(--rez-btn-color);
}

/* rezona_official.css — 値を与える */
:root {
  --rez-btn-radius: 999px;
  --rez-btn-color: var(--rez-blue);
}

/* rezona_journal.css */
:root {
  --rez-btn-radius: 8px;
  --rez-btn-color: var(--rez-primary);
}
```

### `!important`

**新規に書かない。** `!important` は通常の詳細度と読み込み順を無視して宣言を強制するため、後から同じ部品を調整するときにさらに強い上書きを招く。必要に思えたときは、対象セレクタの全出現箇所、詳細度、読み込み順、後置された重複定義を確認し、既存件数を増やさない。件数は固定値を規約に残さず、レビュー時に現行ファイルから数える。

### `@import`

**使わない。** CSSの`@import`は親を読み終えてから子を取りに行くため、往復が1回増える。HTMLの`<link>`で並べる。CSS変数の参照自体は定義順に依存しない。現在の`common.css`は多くのページでページCSSの後にある一方、FVSの書体・コンポーネントCSSや`ending_pv.css`が後続するページもある。読み込み順もカスケード仕様の一部として扱い、理由なく並べ替えない。

### FVSのCSS責務

FVSのCSSは、共通層と画面固有層に分ける。現在のファイル構成を次のとおり扱う。

| ファイル                | 責務                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `fvs_tokens.css`        | FVS全画面の値の正本。色・角丸・余白・影・レイアウト幅・書体・文字階層の変数だけを置く |
| `fvs_typography.css`    | 書体と文字階層の適用のみ                                                              |
| `fvs_design_system.css` | ヘッダー、フッター、ナビゲーション、共通余白などの土台のみ                            |
| `fvs_components.css`    | カード、表、ボタン、案内枠など、再利用する部品の構造のみ                              |
| `fvs_home_views.css`    | `fvs_home.html` の `?page=` ごとの固有レイアウトのみ                                  |
| `fvs_exploration.css`   | Research Archive（`.fvs-archive`）と、研究記録・Ops系ページの画面固有スタイル         |

画面固有CSSは `fvs00_not_found.css`、`fvs01_echo_subject.css`、`fvs02_subject_na0411.css`、`fvs03_lpcd.css`、`fvs04_rp18_observation.css`、`fvs06_tsugubito_plan.css`、`fvs07_rp01_creation.css`、`fvs11_system.css`、`fvs_internal_document.css`、`fvs_restricted.css`、`fvs_system_manual.css`。`fvs_home_adjustments.css` はFVS TOPの現行追補として維持する。

**新しい画面別追補ファイルを判断なしに増やさない。** 既存の画面固有CSSまたは現行追補へ置けるかを先に確認する。既存の `fvs_home_adjustments.css` は統合判断が保留されているため、レビューで独立ファイルであることだけを繰り返し指摘しない。

**HTML内に `<style>` を書かない。** インラインのスタイルは検索にも差分にも乗らず、統合時に見落とす。追補であっても該当画面のCSSへ置く。

例外は、同じHTML内のインラインスクリプトと対で動く初期描画制御だけ。`fvs_home.html` の `<script>`（`data-fvs-page` を立てる）と `<style id="fvs-view-boot">`（`?page=` 指定時にTOPのセクションを描かない）がこれにあたる。分けると対応関係が追えなくなるため同じ場所に置く。**この例外を使うときは `id` と、何と対になっているかのコメントを必ず付ける。** 見た目の調整をここに紛れ込ませない。

**値の直書きをしない。** 色・角丸・余白は `fvs_tokens.css` のトークンを `var()` で参照する。トークンにない値が必要になったら、その画面に直書きするのではなく、まずトークンとして妥当かを検討する。

構造プロパティ（`display`、`white-space`、グリッド定義など）は土台または部品のどちらか一方だけが持つ。ページ固有CSSは色・内容配置以外の共通部品を再定義しない。

---

## 5. JavaScript規約

### 基本の形

**ロジックファイルはIIFEで包む。** グローバルを汚さない。

```js
/**
 * レゾナ公式サイトの画面制御。
 * rezona_home.html / rezona_cmp_20260520.html から読み込む。
 */
(() => {
  const officialPage = new URLSearchParams(location.search).get("page");
  …
})();
```

**データファイルはIIFEで包まない。** `window.XXX = […]` を直接書く。

### グローバル変数名

```
window.<大文字スネークケース>
```

| 変数                          | 定義元                    |
| ----------------------------- | ------------------------- |
| `window.ECHO_AGAIN_UTIL`      | `shared/util.js`          |
| `window.SHARED_WEB_SEARCH`    | `shared/util.js`          |
| `window.BLOG_ARTICLES`        | `nao_articles.js`        |
| `window.REZONA_OFFICIAL_NEWS` | `rezona_official_data.js` |
| `window.REZONA_JOURNAL_POSTS` | `rezona_journal_data.js`  |
| `window.REZONA_CHAT_DATA`     | `rezona_chat_data.js`     |
| `window.FVS_PUBLIC_DATA` ほか | `fvs_*_data.js`           |

**レゾナのグローバル変数だけ `REZONA_`（ファイル名は `rezona_`）。** ブランドのロゴ表記が `KARAOKE REZONA` であることに合わせた既存の慣習。**新規追加もこれに従う。**

### 受け取り側は必ずフォールバックを書く

```js
const NEWS = window.REZONA_OFFICIAL_NEWS || [];
```

`<script>` の順序ミスで `undefined` になっても、エラーで全体が止まらないようにする。

### 共有ユーティリティ

**HTMLエスケープは `shared/util.js` を使う。自前実装しない。**

```js
const esc = (value = "") => window.ECHO_AGAIN_UTIL.escapeHtml(value);
```

**`innerHTML` に値を入れるときは必ずエスケープを通す。**

### 関数の粒度

**1ファイルの処理を上から下へ一直線に書かない。** 役割ごとに名前付き関数へ分け、最後に呼び出す。

```js
(() => {
  const setupNav = () => { … };
  const renderHome = () => { … };
  const renderMenu = () => { … };

  const VIEWS = { "": renderHome, menu: renderMenu };

  setupNav();
  (VIEWS[page ?? ""] ?? renderDetail)();
})();
```

**ファイル末尾の振り分け表を見れば全体像がわかる状態**を目標にする。

### ファイル先頭コメント

**ロジックファイルには3行のヘッダーを置く。**

```js
/**
 * 何をするファイルか。
 * どのHTMLから読み込まれるか。
 */
```

「どのHTMLから読み込まれるか」は特に重要。**このプロジェクトは1つのJSが複数ページから読まれる**ため、影響範囲がここにしか書かれていない。

### テンプレートリテラル

**HTML文字列は改行して書く。** Prettierは文字列の中を折れないため、1行1,000字を超えると差分が読めなくなる。

```js
root.innerHTML = `
  <header><h1>稼働環境</h1></header>
  <div class="env-table">…</div>`;
```

**例外：`<pre>` の中身と `white-space: pre-wrap` を当てた要素**では改行しない。

---

## 6. HTML規約

### `data-` 属性

**JSから掴む要素は `data-` 属性で指定する。クラス名をセレクタに使わない。**
クラスは見た目、`data-` は振る舞い、と役割を分ける。

```html
<div data-blog-index></div>
```

命名は **`data-<対象>-<役割>`** のハイフン区切り。

### キャッシュバスター

**すべての `<script src>` `<link href>` `media` 参照に `?v=YYYYMMDD` を付ける。**
**プロジェクト全体で1つの値に揃える必要はない。** 更新したアセットの値だけを更新し、変更していない参照を一括置換しない。

**同じ日に2回更新したときは `?v=YYYYMMDD-2` のように連番を足す。** 日付だけだと、午前の版を読み込んだブラウザが午後の修正を取りに行かない。連番は次の日付更新でリセットする。

**同じファイルを複数のHTMLから読むときは、値を必ず一致させる。** ずれると同じファイルが別URLとして二重に取得される。

```html
<script src="assets/js/rezona_chat.js?v=20260822"></script>
```

**ESモジュール内部の `import` には `?v=` が付かない。** `assets/js/core/` を触ったときは、この方法ではキャッシュが切れない点に注意。

### `<script>` の読み込み順

```html
<script src="assets/js/shared/util.js?v=…"></script>
<!-- 1. ユーティリティ -->
<script src="assets/js/rezona_chat_data.js?v=…"></script>
<!-- 2. データ -->
<script src="assets/js/rezona_chat.js?v=…"></script>
<!-- 3. ロジック -->
<script src="assets/js/core/index.js?v=…"></script>
<!-- 4. YACHO -->
```

**この順序を崩すと、エラーは出ずに中身だけ空になる。**

### `<base href="../">` とESモジュール

`contents/` 配下のHTMLは `<base href="../">` を持つ。**インラインの `<script type="module">` の `import` は、この base を基準に解決される。**

```html
<script type="module">
  import { initVisitTracker } from './assets/js/core/visitTracker.js';  <!-- 正 -->
  import { initVisitTracker } from '../assets/js/core/visitTracker.js'; <!-- 誤：サイトルートの1階層上を見る -->
</script>
```

`../` と書くとサイトルートよりさらに上を取りに行く。ドメイン直下に置いた場合だけ偶然通り、サブディレクトリに置くと404になる。`assets/...` と接頭辞なしで書くのはbare specifierとして別扱いになりエラーなので、**`./` を付ける**。外部ファイルの `<script src>` は base 相対でよい（`assets/js/...`）。

### メタ情報

- 全ページ `noindex`
- **`og:` はネタバレしないページのみ**（入口・公開サイト）。終盤ページには意図的に付けない

---

## 7. 整形

`.prettierrc` と `.editorconfig` に従う。

```json
{ "printWidth": 100, "singleQuote": false, "semi": true }
```

```
charset = utf-8 / end_of_line = lf / insert_final_newline = true
```

**コミット前に Prettier をかける。**

---

## 8. 既知の例外

**以下は規約から外れているが、C-1・C-3により変更できない、または変更コストが効果を上回るもの。** 新規ファイルはこれを踏襲しない。

| 対象                                      | 規約とのずれ                  | 理由                                                             |
| ----------------------------------------- | ----------------------------- | ---------------------------------------------------------------- |
| `index.html` ↔ `blog_*.css/js`           | HTML名と資産名が違う          | HTMLはリネーム不可（C-3）                                        |
| `websearch_search.html` ↔ `websearch_*.css/js`     | 同上                          | 同上                                                             |
| `rezona_staff.html` ↔ `rezona_journal.*` | HTMLだけ `staff`              | 同上                                                             |
| `nao_style.css` `websearch_style.css`    | `_style` 接尾辞               | 改名可能。優先度低                                               |
| `.page-list__*`                           | BEM記法                       | `assets/js/core/` 由来（C-2）                                    |
| 規約外接頭辞のCSS変数                     | 接頭辞表と不一致              | 既存分は段階的に許可接頭辞へ移行し、新規には増やさない           |
| `.staff-*` クラス                         | 下位識別子が`journal`ではない | スタッフブログの既存HTML・JSと結び付いている。新規には増やさない |
| 既存CSSの`!important`                     | 共通UI以外にも残存            | 新規追加せず、対象CSSを改修するときに詳細度と読み込み順を見直す  |

---

## 9. 変更時に一緒に直すもの

**片方だけ直すと静かに壊れる組み合わせ。**

| 変えたもの           | 一緒に直すもの                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| `data-page-slug`     | `data/structure.json`の`slug`。`ending_pv`の場合のみ`common.css`のページカウンター位置指定も更新 |
| CSSクラス名          | そのクラスを `classList` で操作しているJS                                                        |
| `window.XXX` の名前  | データ側と参照側の両方                                                                           |
| データファイルの追加 | 全該当HTMLの `<script>`（読み込み順に注意）                                                      |
| 固有名詞の表記       | `docs/terms.md` と、そこに挙げた全ファイル                                                       |
| メディアのファイル名 | HTML・CSS・JSの全参照                                                                            |
