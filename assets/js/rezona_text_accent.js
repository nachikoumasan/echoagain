/**
 * rezona_text_accent.js — レゾナ公式サイト各ビューの見出し文字アクセントを付与する。
 * 読み込み元: contents/rezona_home.html、contents/rezona_cmp_20260520.html、
 * contents/rezona_staff.html。
 * 依存: 各ページの .page-hero .eyebrow。
 */
(() => {
  "use strict";

  const pageAccent = {
    price: { letter: "e", occurrence: 0 },
    rooms: { letter: "c", occurrence: 0 },
    menu: { letter: "o", occurrence: 0 },
    access: { letter: "h", occurrence: 0 },
  };

  const accentConfiguredLetter = () => {
    if (document.querySelector(".rezona-red-letter")) return;

    const page = new URLSearchParams(location.search).get("page") || "";
    const config = pageAccent[page];
    const eyebrow = document.querySelector("main > .page-hero .eyebrow");
    if (!config || !eyebrow) return;

    const text = eyebrow.textContent || "";
    const matches = [...text.matchAll(new RegExp(config.letter, "gi"))];
    const match = matches[config.occurrence];
    if (!match) return;

    const index = match.index;
    const fragment = document.createDocumentFragment();
    fragment.append(document.createTextNode(text.slice(0, index)));
    const letter = document.createElement("span");
    letter.className = "rezona-red-letter";
    letter.textContent = text[index];
    fragment.append(letter, document.createTextNode(text.slice(index + 1)));
    eyebrow.replaceChildren(fragment);
  };

  const start = () => {
    accentConfiguredLetter();
    const observer = new MutationObserver((changes) => {
      if (changes.some((change) => change.addedNodes.length)) accentConfiguredLetter();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
