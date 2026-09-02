/**
 * imageLightbox.js — 画像を押すと大きく表示するライトボックス。
 * 読み込み元: contents/rezona_staff.html。
 * 依存: assets/css/shared_image_lightbox.css。
 *
 * 使い方: 対象の <img> に data-zoomable を付ける（記事の描画後に差し込まれても効く）。
 * クリック／Enter／Spaceで開き、Escか背景クリック、閉じるボタンで閉じる。
 * 表示は画面に収まる大きさまで。さらに拡大する機能は持たない
 * （スマートフォンのピンチ操作はブラウザ側の機能としてそのまま使える）。
 */
(() => {
  "use strict";

  const SELECTOR = "img[data-zoomable]";

  let overlay = null;
  let figure = null;
  let frame = null;
  let image = null;
  let caption = null;
  let lastFocused = null;

  const build = () => {
    overlay = document.createElement("div");
    overlay.className = "image-lightbox";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "画像の拡大表示");
    overlay.innerHTML = `
      <div class="image-lightbox-bar">
        <button class="image-lightbox-button" type="button" data-lightbox-close>閉じる</button>
      </div>
      <figure class="image-lightbox-figure">
        <div class="image-lightbox-frame" data-lightbox-frame>
          <img alt="" data-lightbox-image>
        </div>
        <figcaption data-lightbox-caption></figcaption>
      </figure>`;
    document.body.appendChild(overlay);
    figure = overlay.querySelector(".image-lightbox-figure");
    frame = overlay.querySelector("[data-lightbox-frame]");
    image = overlay.querySelector("[data-lightbox-image]");
    caption = overlay.querySelector("[data-lightbox-caption]");

    overlay.addEventListener("click", (event) => {
      if (event.target === overlay || event.target === figure || event.target === frame) close();
    });
    overlay.querySelector("[data-lightbox-close]").addEventListener("click", close);
    // 表示中の画像を押したら閉じる。拡大はしない。
    image.addEventListener("click", close);

    document.addEventListener("keydown", (event) => {
      if (overlay.hidden) return;
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab") return;
      // 開いている間はライトボックス内にフォーカスを閉じ込める。
      const targets = [...overlay.querySelectorAll("button")];
      const first = targets[0];
      const last = targets[targets.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  };

  function open(source) {
    if (!overlay) build();
    lastFocused = document.activeElement;
    image.src = source.currentSrc || source.src;
    image.alt = source.alt || "";
    const text = source.dataset.zoomCaption || source.alt || "";
    caption.textContent = text;
    caption.hidden = !text;
    overlay.hidden = false;
    document.body.classList.add("is-lightbox-open");
    overlay.querySelector("[data-lightbox-close]").focus();
  }

  function close() {
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    image.removeAttribute("src");
    document.body.classList.remove("is-lightbox-open");
    if (lastFocused?.focus) lastFocused.focus();
  }

  /* 記事は描画後に差し込まれるため、イベントは document 側で受ける。 */
  document.addEventListener("click", (event) => {
    const target = event.target.closest?.(SELECTOR);
    if (!target) return;
    event.preventDefault();
    open(target);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const target = document.activeElement?.closest?.(SELECTOR);
    if (!target) return;
    event.preventDefault();
    open(target);
  });

  /* 押せる画像だと分かるよう、対象の画像へ操作用の役割を与える。 */
  const markup = () => {
    document.querySelectorAll(SELECTOR).forEach((img) => {
      if (img.dataset.zoomReady) return;
      img.dataset.zoomReady = "1";
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      if (!img.getAttribute("aria-label")) {
        img.setAttribute("aria-label", `${img.alt || "画像"}を拡大表示`);
      }
    });
  };
  markup();
  new MutationObserver(markup).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
