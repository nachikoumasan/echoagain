/**
 * websearch_page.js — 作中ウェブ検索結果ページの表示制御。
 * 読み込み元: contents/websearch_search.html。
 * 依存: shared/util.js（window.SHARED_WEB_SEARCH）。
 * 役割: 検索語を判定して結果レイアウトを切り替え、狭い画面ではサイドパネルを
 *       本文の間に差し込み、口コミの折りたたみとダミーリンクの無効化を行う。
 */
(() => {
  "use strict";

  const search = window.SHARED_WEB_SEARCH;
  if (!search) console.warn("[websearch] 検索ユーティリティが読み込まれていません");
  const classify = (value) => search?.classify(value) ?? null;

  const form = document.querySelector(".search-box");
  const input = form?.querySelector("input");
  const zero = document.querySelector(".search-zero");
  const layouts = new Map(
    [...document.querySelectorAll(".search-layout[data-search-kind]")].map((layout) => [
      layout.dataset.searchKind,
      layout,
    ]),
  );

  const show = (value) => {
    const kind = classify(value);
    layouts.forEach((layout, layoutKind) => {
      layout.hidden = layoutKind !== kind;
    });
    if (zero) zero.hidden = kind !== null;
    document.title = value ? `${value} - ウェブ検索` : "ウェブ検索";
  };

  if (input) {
    // 初期値は空。前のページから ?q= が渡されたときだけ、その語で検索した状態にする。
    const query = new URLSearchParams(location.search).get("q")?.trim();
    input.value = query || "";
    show(input.value);
  }

  window.ECHO_AGAIN_UTIL?.preventComposingEnter?.(input);

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value.trim();
    // 結果のある語は、URLに検索語を残すためリロードを挟む。
    if (search?.hit(value)) {
      location.href = `websearch_search.html?q=${encodeURIComponent(value)}`;
      return;
    }
    show(value);
  });

  /* 文字化け復元ツール。文字化け文字列を入れたときだけ復元後の語を返す。 */
  const mojibakeForm = document.querySelector("[data-mojibake-form]");
  const mojibakeInput = document.querySelector("[data-mojibake-input]");
  const mojibakeResult = document.querySelector("[data-mojibake-result]");
  if (mojibakeForm && mojibakeInput && mojibakeResult) {
    window.ECHO_AGAIN_UTIL?.preventComposingEnter?.(mojibakeInput);
    mojibakeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = mojibakeInput.value.trim();
      const restored = value ? search?.restoreMojibake?.(value) : null;
      if (restored) {
        mojibakeResult.textContent = `復元結果：${restored}`;
        mojibakeResult.classList.remove("is-error");
      } else {
        mojibakeResult.textContent = "復元できませんでした。";
        mojibakeResult.classList.add("is-error");
      }
      mojibakeResult.hidden = false;
    });
    mojibakeInput.addEventListener("input", () => {
      mojibakeResult.hidden = true;
    });
  }

  /* 980px以下ではサイドパネルを1件目の結果の直後へ移し、それより広ければ
   * レイアウト直下（右カラム）へ戻す。rezona と fvs で扱いは同じ。 */
  const sidePanels = [
    [layouts.get("rezona"), ".place-panel"],
    [layouts.get("fvs"), ".fvs-knowledge-panel"],
  ];
  const narrow = matchMedia("(max-width: 980px)");
  const arrangeSidePanels = () => {
    sidePanels.forEach(([layout, selector]) => {
      const panel = layout?.querySelector(selector);
      const primary = layout?.querySelector(".results .primary-result");
      if (!panel || !primary) return;
      if (narrow.matches) primary.insertAdjacentElement("afterend", panel);
      else layout.append(panel);
    });
  };
  arrangeSidePanels();
  narrow.addEventListener?.("change", arrangeSidePanels);

  /* 狭い画面のときだけ口コミを2件に畳む。広い画面へ戻したら状態も戻す。 */
  const reviewToggle = document.querySelector("[data-review-toggle]");
  const reviewList = document.querySelector(".review-list");
  const compactReviews = matchMedia("(max-width: 760px)");
  const collapseReviews = () => {
    if (!reviewToggle || !reviewList) return;
    reviewList.classList.remove("is-expanded");
    reviewToggle.setAttribute("aria-expanded", "false");
    reviewToggle.textContent = "すべて見る";
  };
  reviewToggle?.addEventListener("click", () => {
    if (!reviewList || !compactReviews.matches) return;
    const expanded = reviewList.classList.toggle("is-expanded");
    reviewToggle.setAttribute("aria-expanded", String(expanded));
    reviewToggle.textContent = expanded ? "閉じる" : "すべて見る";
  });
  compactReviews.addEventListener?.("change", () => {
    if (!compactReviews.matches) collapseReviews();
  });
  collapseReviews();

  /* 遷移先のないダミー結果は、リンクとして扱われないようにする。
   * href を外した <a> はフォーカス対象にならないので tabindex は不要。 */
  document.querySelectorAll("a.dummy-link").forEach((link) => {
    link.removeAttribute("href");
    link.removeAttribute("target");
    link.setAttribute("aria-disabled", "true");
  });
})();
