/**
 * rezona_monitor_form.js — モニター応募フォームの送信抑止。
 * 読み込み元: contents/rezona_monitor_form.html。依存: なし。
 * 対象: data-static-form を持つフォーム。
 * 備考: 送信ボタンが disabled なので実際には送信されないが、
 *       ボタンを有効化したときの保険としてここでも止めている。
 */
(() => {
  "use strict";

  const preventSubmission = (form) => {
    form.addEventListener("submit", (event) => event.preventDefault());
  };

  document.querySelectorAll("form[data-static-form]").forEach(preventSubmission);
})();
