# ECHO AGAIN / One More Song

複数の架空サイトを横断して調査する、Web探索型ARGです。

## 構成

- `index.html` — 奈緒のブログ（体験の起点）
- `contents/` — 各サイトのHTMLページ（19枚。うち`data/structure.json`登録は9枚。ルートの`index.html`を含む登録総数は10ページ）
- `assets/js/core/` — YACHOのランタイム（ページカウンター・訪問履歴）。YACHO所有のため直接編集しない
- `assets/js/shared/` — 複数サイトで共有するユーティリティ
- `data/structure.json` — ページ一覧。slugはHTMLの`data-page-slug`と一致させる
- `docs/coding-guidelines.md` — ファイル配置・命名規則・コーディング規約
- `docs/terms.md` — 固有名詞の正式表記
- `docs/review-prompt.md` — 定期コード点検の指示文（publish前・月1回）
- `docs/qa-prompt.md` — 体験品質チェックの指示文（シナリオ改変時・publish前）

## 注意

- `data-page-slug`を変更した場合は、`data/structure.json`の`slug`を同時に更新する。`ending_pv`を変更する場合のみ、`common.css`のページカウンター位置指定も更新する
- `assets/js/core/`はpublish時に上書きされる可能性があるため、変更が必要な場合はYACHO側で対応する
- publish前に、公開不要な補助データや確認用ファイルが出力対象から除外されていることを確認する
- OG情報は入口の`index.html`と公開サイトに限定し、終盤ページにはネタバレ防止のため意図的に追加しない
