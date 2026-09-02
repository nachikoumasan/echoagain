/**
 * fvs02_subject_na0411.js — 利用経過グラフの棒の長さを --fvs-value から算出する。
 * 読み込み元: contents/fvs02_subject_na0411.html。依存: なし。
 */
(() => {
  "use strict";

  document.querySelectorAll(".na0411-bars li").forEach((bar) => {
    const value = Number.parseFloat(getComputedStyle(bar).getPropertyValue("--fvs-value"));
    if (Number.isFinite(value)) bar.style.setProperty("--fvs-fill", `${Math.max(0, Math.min(value, 100))}%`);
  });

  document.body.classList.add("is-ready");
})();
