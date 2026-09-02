/**
 * fvs_home_archive.js — サイト右上の検索窓1つで、研究資料・音声資料・開示状況を返す。
 * 読み込み元: contents/fvs_home.html。
 * 依存: assets/js/shared/util.js、assets/js/fvs_exploration_data.js、assets/js/fvs_audio_records.js。
 *
 * 検索の当たり判定（matches）は情報開示順を決める要なので変更しない。
 * ここで扱うのは、検索窓を1つにしたうえでの見せ方と操作コストだけ。
 *   - 入力に追従する逐次検索（200ms）
 *   - ヘッダー直下に開く検索結果パネル（Esc・外側クリック・閉じるボタンで閉じる）
 *   - 音声資料番号が一致したときは、パネル先頭に音声資料を出す
 */
(() => {
  "use strict";

  const data = window.FVS_EXPLORATION;
  const utility = window.ECHO_AGAIN_UTIL;
  const form = document.querySelector("[data-header-search]");
  const input = document.querySelector("[data-header-search-query]");
  const panel = document.querySelector("[data-search-panel]");
  const results = document.querySelector("[data-home-archive-results]");
  const empty = document.querySelector("[data-search-empty]");
  const emptyQuery = document.querySelector("[data-search-empty-query]");
  const closeButton = document.querySelector("[data-search-close]");
  if (
    !data ||
    !utility?.normalizeText ||
    !utility?.escapeHtml ||
    !form ||
    !input ||
    !panel ||
    !results ||
    !empty
  ) {
    return;
  }

  const normalize = utility.normalizeText;
  const escapeHtml = (value) => utility.escapeHtml(value, "doubleQuote");
  const hiddenDocuments = data.hiddenDocuments || [];
  const audioRecords = window.FVS_AUDIO_RECORDS || [];
  const documentAccess = window.FVS_DOCUMENT_ACCESS || {};

  /* 2026-08-28: ウェブ検索・レゾナくんチャットと判定をそろえ、
     大文字小文字・全半角・スペースの表記ゆれを吸収する（完全一致のまま）。 */
  const matches = (doc, rawQuery) => {
    const query = normalize(rawQuery);
    const terms = doc.terms || [];
    return (
      Boolean(query) &&
      hiddenDocuments.includes(doc) &&
      terms.some((term) => normalize(term) === query)
    );
  };

  /* ---------------- パネルの開閉 ---------------- */

  // 閉じた直後は、フォーカス復帰と（Escapeによる検索欄クリアで起きる）入力イベントで
  // 開き直してしまうため、それぞれ1回だけ抑止する。
  let timer = 0;
  let suppressFocusOpen = false;
  let suppressInputOpen = false;
  const openPanel = () => {
    panel.hidden = false;
  };
  const closePanel = () => {
    panel.hidden = true;
    window.clearTimeout(timer);
    suppressFocusOpen = true;
  };

  closeButton?.addEventListener("click", () => {
    closePanel();
    input.focus();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      closePanel();
      // type="search" はEscapeで値が消え、その input イベントで開き直してしまう。
      suppressInputOpen = true;
      input.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (panel.hidden) return;
    if (panel.contains(event.target) || form.contains(event.target)) return;
    closePanel();
  });

  /* ---------------- 結果の組み立て ---------------- */

  const RESULT_LIMIT = 6;
  const readAccess = (item) => {
    if (!item?.href) return null;
    // 拡張子なしのURL（公開環境）でも引けるようにする。
    const name = decodeURIComponent(String(item.href).split("/").pop().split(/[?#]/)[0] || "");
    return documentAccess[name] || documentAccess[`${name}.html`] || null;
  };
  const accessBadge = (access) =>
    access?.label
      ? `<i class="har-badge ${escapeHtml(access.className || "is-confidential")}">${escapeHtml(access.label)}</i>`
      : "";
  const resultCard = (doc, access) => {
    const openable = Boolean(doc.href);
    const content = `
        <span class="har-head"
          ><i class="har-id">${escapeHtml(doc.id)}</i
          >${accessBadge(access)}</span>
        <strong class="har-title">${escapeHtml(doc.title)}</strong>`;
    if (!openable) return `<article class="home-archive-result is-locked">${content}</article>`;
    return `<a class="home-archive-result" href="${escapeHtml(doc.href)}" target="_blank" rel="noopener noreferrer">${content}</a>`;
  };

  const audioResult = (record, access) => {
    if (!record.href) return "";
    return `<a class="home-archive-result" href="${escapeHtml(record.href)}" target="_blank" rel="noopener noreferrer">
      <span class="har-head"><i class="har-id">${escapeHtml(record.id)}</i>${accessBadge(access)}</span>
      <strong class="har-title">${escapeHtml(record.title || "音声資料")}</strong>
    </a>`;
  };

  let renderRequest = 0;
  const render = async (rawQuery = "") => {
    const currentRequest = ++renderRequest;
    const term = String(rawQuery || "").trim();
    const normalizedTerm = normalize(term);
    const record = normalizedTerm
      ? audioRecords.find((item) => normalize(item.id) === normalizedTerm)
      : null;
    const matched = term
      ? hiddenDocuments.filter((doc) => matches(doc, term))
          .sort((a, b) => String(b.date).localeCompare(String(a.date)))
      : [];
    const shown = matched.slice(0, RESULT_LIMIT);
    const recordAccess = record ? readAccess(record) : null;
    const shownAccess = shown.map(readAccess);
    if (currentRequest !== renderRequest) return;
    results.innerHTML = `${record ? audioResult(record, recordAccess) : ""}${shown
      .map((doc, index) => resultCard(doc, shownAccess[index]))
      .join("")}`;

    const nothing = Boolean(term) && !record && matched.length === 0;
    empty.hidden = !nothing;
    if (emptyQuery) emptyQuery.textContent = term ? `「${term}」に一致する登録はありません。` : "";
  };

  /* ---------------- 入力 ---------------- */

  input.addEventListener("input", () => {
    window.clearTimeout(timer);
    if (suppressInputOpen) {
      suppressInputOpen = false;
      return;
    }
    timer = window.setTimeout(() => {
      render(input.value);
      openPanel();
    }, 200);
  });
  input.addEventListener("focus", () => {
    if (suppressFocusOpen) {
      suppressFocusOpen = false;
      return;
    }
    render(input.value);
    openPanel();
  });
  utility.preventComposingEnter?.(input);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    window.clearTimeout(timer);
    suppressInputOpen = false;
    render(input.value);
    openPanel();
  });

  render("");
})();
