/**
 * fvs_access.js — FVS内部文書の閲覧区分を一元管理する。
 * 読み込み元: contents/fvs_home.html、contents/fvs01〜fvs09の各文書。
 * 依存: なし（window.FVS_DOCUMENT_ACCESS を公開）。
 */
(() => {
  "use strict";

  const documents = {
    "fvs01_echo_subject.html": { label: "限定公開", className: "is-limited" },
    "fvs02_subject_na0411.html": { label: "関係部門限定", className: "is-department" },
    "fvs03_lpcd.html": { label: "関係部門限定", className: "is-department" },
    "fvs04_rp18_observation.html": { label: "関係部門限定", className: "is-department" },
    "fvs05_audio_record.html": { label: "関係部門限定", className: "is-department" },
    "fvs06_tsugubito_plan.html": { label: "機密", className: "is-confidential" },
    "fvs07_rp01_creation.html": { label: "機密", className: "is-confidential" },
    "fvs08_safety_request.html": { label: "機密", className: "is-confidential" },
    "fvs09_system_manual.html": { label: "運用管理者限定", className: "is-operator" },
  };

  window.FVS_DOCUMENT_ACCESS = documents;

  /* 公開環境ではURLから拡張子が落ちる（/contents/fvs08_safety_request）ため、
     ファイル名そのままでは辞書を引けない。body の data-page-slug を第一の手掛かりにし、
     URL側も拡張子の有無どちらでも引けるようにする。 */
  const resolveAccess = () => {
    const slug = (document.body?.getAttribute("data-page-slug") || "").trim();
    if (slug && documents[`${slug}.html`]) return documents[`${slug}.html`];
    const name = decodeURIComponent(window.location.pathname.split("/").pop() || "");
    return documents[name] || documents[`${name}.html`] || null;
  };

  document.addEventListener("DOMContentLoaded", () => {
    const access = resolveAccess();
    if (!access) return;
    document.querySelectorAll("[data-fvs-access]").forEach((element) => {
      // HTMLに書かれた表記が正。JSは空のときだけ補う。
      if (element.textContent.trim()) return;
      element.textContent = access.label;
    });
  });
})();
