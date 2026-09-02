/**
 * shared/util.js — 複数サイトで共有する表示・検索ユーティリティ。
 * 読み込み元: index.html、contents/websearch_search.html、contents/fvs_home.html、contents/fvs10_system.html、contents/rezona_home.html、contents/rezona_cmp_20260520.html、contents/rezona_staff.html。
 * 依存: なし（window.ECHO_AGAIN_UTIL と window.SHARED_WEB_SEARCH を公開）。
 * 役割: HTMLエスケープ、日付整形、検索文字列の正規化と分類を提供する。
 */
(() => {
  "use strict";

  // NFKC・小文字化・空白除去により、全半角や大文字小文字など検索時の表記ゆれを吸収する。
  const normalizeText = (value) =>
    String(value ?? "")
      .normalize("NFKC")
      .toLocaleLowerCase("ja")
      .replace(/[\s\u3000]+/g, "");

  const formatDate = (value) => {
    const match = String(value ?? "").match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    return match ? `${match[1]}年${Number(match[2])}月${Number(match[3])}日` : String(value ?? "");
  };

  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  const patterns = {
    all: /[&<>"']/g,
    doubleQuote: /[&<>"]/g,
    basic: /[&<>]/g,
  };
  const escapeHtml = (value, mode = "all") =>
    String(value).replace(patterns[mode] || patterns.all, (character) => entities[character]);

  /* 別タブで開く。window.open() は iOS Safari がポップアップとみなして
     ブロックするため、リンクのクリックとして扱われる <a target="_blank"> を
     その場で作って押す。クリック直後の同期処理でのみ有効。 */
  const openInNewTab = (url) => {
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.style.display = "none";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
  };

  /* 日本語入力の変換確定Enterで検索が走らないようにする。
     変換中のEnter（isComposing）はフォーム送信させず、確定だけに使わせる。 */
  const preventComposingEnter = (element) => {
    element?.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && event.isComposing) event.preventDefault();
    });
  };

  window.ECHO_AGAIN_UTIL = Object.freeze({
    ...(window.ECHO_AGAIN_UTIL || {}),
    normalizeText,
    formatDate,
    escapeHtml,
    openInNewTab,
    preventComposingEnter,
  });

  const normalize = (value) => window.ECHO_AGAIN_UTIL.normalizeText(value);
  // 大文字小文字・全半角・空白の表記ゆれを吸収したうえで、検索語と完全一致した入力だけ結果を表示する。
  const rezonaTerm = "カラオケレゾナ鈴森駅前店";
  const fvsTerm = "未来音声科学研究所";
  const nachikoTerm = "nachiko";
  // fvs05の音声資料に出てくる文字化け文字列。検索すると復元ツールの結果を返す。
  const mojibakeTerm = "邯吩ｺｺ險育判";
  const mojibakeAnswer = "継人計画";
  const classify = (value) => {
    const query = normalize(value);
    const matches = (term) => Boolean(query) && query === normalize(term);
    if (matches(fvsTerm)) return "fvs";
    if (matches(nachikoTerm)) return "nachiko";
    if (matches(rezonaTerm)) return "rezona";
    if (matches(mojibakeTerm)) return "mojibake";
    return null;
  };

  /* 絞り込みを促す語。ここに挙げた3語だけを対象とし、勝手に広げない。
     「該当なし」ではなく「検索結果が多すぎる」と案内する。 */
  const broadTerms = ["レゾナ", "カラオケレゾナ", "鈴森駅"];
  const isTooBroad = (value) => {
    const query = normalize(value);
    if (!query || classify(value)) return false;
    return broadTerms.some((term) => normalize(term) === query);
  };

  // 文字化け文字列を渡されたときだけ復元後の語を返す。
  const restoreMojibake = (value) =>
    normalize(value) === normalize(mojibakeTerm) ? mojibakeAnswer : null;

  window.SHARED_WEB_SEARCH = Object.freeze({
    normalize,
    classify,
    mojibakeTerm,
    restoreMojibake,
    hit: (value) => classify(value) !== null,
    isTooBroad,
  });
})();
