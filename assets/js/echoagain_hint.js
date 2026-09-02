/**
 * echoagain_hint.js — ヒントページの段階開示を制御する。
 * 読み込み元: hint.html。
 * 依存: hint.html の .hint-step / .hint-level 構造。
 * 役割: 各ヒントを順番に解放し、未解放の操作を抑止する。
 */
(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".hint-step").forEach((step) => {
      const levels = [...step.querySelectorAll(":scope > div > .hint-level")];
      const setLocked = (level, locked) => {
        const summary = level.querySelector(":scope > summary");
        level.classList.toggle("is-locked", locked);
        summary.setAttribute("aria-disabled", String(locked));
        summary.tabIndex = locked ? -1 : 0;
      };

      levels.forEach((level, index) => {
        const summary = level.querySelector(":scope > summary");
        setLocked(level, index > 0);
        summary.addEventListener("click", (event) => {
          if (level.classList.contains("is-locked")) event.preventDefault();
        });
        summary.addEventListener("keydown", (event) => {
          if (
            level.classList.contains("is-locked") &&
            (event.key === "Enter" || event.key === " ")
          )
            event.preventDefault();
        });
        level.addEventListener("toggle", () => {
          if (level.open && levels[index + 1]) setLocked(levels[index + 1], false);
        });
      });
    });
  });
})();
