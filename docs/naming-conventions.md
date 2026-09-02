# ファイル命名規則

最終更新: 2026-08-23

## 基本形

```
{site}_{category}_{name}[_{variant}].{ext}
```

全て小文字 snake_case。

### site（サイト識別子）

| prefix | 対象 |
|---|---|
| `nao` | 奈緒のブログ「日々の置き場所」（`index.html`） |
| `websearch` | ウェブ検索ページ |
| `rezona` | カラオケレゾナ 鈴森駅前店 |
| `nachiko` | なちこ 楽曲歌唱キャンペーン |
| `fvs` | 未来音声科学研究所 |
| `ending` | ENDING |
| `shared` | 複数サイトで共有する素材 |

**「レゾナ」のローマ字表記は `rezona` が正。** `resona` は使用しない。

### category（media のみ）

`hero` / `header` / `icon` / `logo` / `favicon` / `apple_touch` / `photo` / `banner`
/ `article` / `blog` / `campaign` / `menu` / `room` / `cover` / `mascot`

アイコンは用途で4系統に分ける。

| 命名 | 用途 |
|---|---|
| `rezona_icon_deco_*.svg` | CSS背景の装飾線画 |
| `rezona_icon_ui_*.png` | 設備アイコン |
| `rezona_icon_nav_*.png` | 見出しアイコン |

## ディレクトリ別の規則

### contents/
`{site}_{page}.html`。FVSの探索ページのみ、探索導線の到達順を示す2桁連番を付ける（現行は`fvs00`〜`fvs10`）。連番は探索フロー表の順番と一致させる。区切りはすべてアンダースコア。

### assets/css/, assets/js/
- 1ページ専用のものは、対応するHTMLと同名にする（`fvs02_subject_na0411.html` ↔ `fvs02_subject_na0411.css` / `fvs02_subject_na0411.js`）
- 複数ページで共有するものは連番を付けない（`fvs_tokens.css`, `fvs_exploration.css`, `fvs_restricted.css`, `common.css` など）
- `assets/js/core/`, `assets/js/shared/` 配下は例外的に camelCase（`dataProvider.js` など）

### docs/
kebab-case（`coding-guidelines.md`）。

### media/
生成物の世代サフィックス（`_generated_v1`, `_v2`）は採用時に外す。

## 保留・未解決

- **`assets/css/page-list-modal.css`**
  kebab-case のまま据え置き。
- **`data/structure.json` の slug**
  ファイル名と一致しないものがある（`search` ↔ `websearch_search.html`、`fvs_not_found` ↔ `fvs00_not_found.html`）。
  slug は導線IDとして機能しているため変更していない。
- **音声資料 `AUD-22-260828-04`**
  音声ファイル破損のため再生不可。専用ページでは破損状態と書き起こしのみを表示する。

## FVS探索ページの連番（2026-08-25 時点）

| 連番 | ファイル | 探索順の位置 |
|---|---|---|
| `fvs00_not_found.html` | 404 | 導線外 |
| `fvs01_echo_subject.html` | Echo Again参加者利用状況分析報告 | 1 |
| `fvs02_subject_na0411.html` | NA-0411経過観察記録 | 2 |
| `fvs03_lpcd.html` | 長期接触依存症候群に関する報告 | 3 |
| `fvs04_rp18_observation.html` | 「RP-18」自律行動観察記録 | 4 |
| `fvs05_audio_record.html` | 「RP-18」音声資料 | 5 |
| `fvs06_tsugubito_plan.html` | 継人計画 プロジェクト概要 | 6 |
| `fvs07_rp01_creation.html` | 「RP-01」自律行動観察記録 | 7 |
| `fvs08_safety_request.html` | 対外活動に関する倫理照会と安全措置要請（ES-32-260817 / ES-32-260815） | 8–9 |
| `fvs09_system_manual.html` | 再生体遠隔監視システム運用手順書 | 10 |
| `fvs10_system.html` | FVS OPERATIONS | 11〜13 |
