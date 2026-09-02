/**
 * fvs_research.js — 未来音声科学研究所サイトの公開ページ描画。
 * 読み込み元: contents/fvs_home.html。
 * 依存: fvs_public_data.js、shared/util.js。
 * 役割: ?page= によるビュー切替と、各ビューのカード描画。
 */
(function () {
  "use strict";

  const publicData = window.FVS_PUBLIC_DATA || {};
  const utility = window.ECHO_AGAIN_UTIL || {};
  if (!utility.escapeHtml) {
    console.warn("[fvs] 共通ユーティリティが読み込まれていません");
    return;
  }
  const escapeHtml = (value) => utility.escapeHtml(value || "", "doubleQuote");
  const viewNames = {
    about: "研究所について",
    fields: "研究領域",
    projects: "実証研究",
  };
  // 旧URLの読み替え。?page=research は研究領域へ、廃止した公開ビューはTOPへ。
  const viewAliases = { research: "fields", technology: "", publications: "" };
  // ?page=<name> は同名の id を持つHTML内ビューへ対応し、未指定時はトップを表示する。
  const requestedView = new URLSearchParams(window.location.search).get("page") || "";
  const resolvedView = viewAliases[requestedView] || requestedView;
  const activeView = Object.prototype.hasOwnProperty.call(viewNames, resolvedView)
    ? resolvedView
    : "";
  if (Object.prototype.hasOwnProperty.call(viewAliases, requestedView)) {
    const url = new URL(window.location.href);
    if (activeView) url.searchParams.set("page", activeView);
    else url.searchParams.delete("page");
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }
  document.body.classList.add(`view-${activeView || "home"}`);
  Object.keys(viewNames).forEach((view) => {
    document.body.classList.toggle(`${view}-page`, activeView === view);
  });
  // TOPの各セクションは #home にまとめてある。ビュー指定時はこの1つだけを隠す。
  const homeView = document.getElementById("home");
  if (homeView) homeView.hidden = Boolean(activeView);
  Object.keys(viewNames).forEach((view) => {
    const section = document.getElementById(view);
    if (section) section.hidden = view !== activeView;
  });
  document.querySelectorAll(".global-nav a").forEach((anchor) => {
    const view = new URL(anchor.href, window.location.href).searchParams.get("page") || "";
    anchor.toggleAttribute("aria-current", view === activeView);
    if (view === activeView) anchor.setAttribute("aria-current", "page");
  });
  if (activeView) document.title = `${viewNames[activeView]}｜未来音声科学研究所`;
  document.body.classList.add("fvs-ready");

  const researchAreaImages = {
    音声科学: "media/fvs_top_field_voice.png?v=20260825",
    "知能・人格": "media/fvs_top_field_intelligence.png?v=20260825",
    "人間行動・心理": "media/fvs_top_field_behavior.png?v=20260825",
  };
  document.querySelectorAll("#research-areas .research-area-grid-compact li").forEach((card) => {
    const title = card.querySelector("strong")?.textContent.trim();
    const src = title && researchAreaImages[title];
    if (src && !card.querySelector(".research-area-photo")) {
      const dimensions = [1280, 720];
      // 3枚とも16:9。各画像の実寸を明示して読み込み時のレイアウトずれを防ぐ。
      card.insertAdjacentHTML(
        "afterbegin",
        `<img class="research-area-photo" src="${src}" alt="" aria-hidden="true" width="${dimensions[0]}" height="${dimensions[1]}" loading="lazy" decoding="async">`,
      );
    }
  });
  const organizationDescriptions = {
    音声科学研究センター: "声・話者特性・感情・歌唱・音声生成を研究します。",
    "知能・人格研究センター": "記憶・判断・人物特性など、個人性に関わる知能研究を行います。",
    "人間行動・心理研究センター": "利用行動、関係形成、長期利用時の心理を研究します。",
    AI開発部: "対話AI・音声技術など、AI・研究システムの開発を行います。",
    実証運用部: "社会実証の設備・計測環境の設置、保守、運用を担当します。",
    共同研究推進室: "大学・企業・施設等との共同研究・社会実証を調整します。",
    "研究倫理・安全管理室": "研究倫理、安全性評価、研究データの管理を担当します。",
  };
  document.querySelectorAll("#organization .org-units article").forEach((card) => {
    const name = card.querySelector("h4")?.textContent.trim();
    const description = name && organizationDescriptions[name];
    if (description && card.querySelector("p")) card.querySelector("p").textContent = description;
  });

  const fieldIcons = [
    "media/fvs_icon_voice_science.svg?v=20260825",
    "media/fvs_icon_intelligence_personality.svg?v=20260825",
    "media/fvs_icon_behavior_psychology.svg?v=20260825",
  ];
  // TOPの研究領域カードに敷く写真。3枚とも 1280x720。
  const fieldPhotos = [
    "media/fvs_top_field_voice.png?v=20260825",
    "media/fvs_top_field_intelligence.png?v=20260825",
    "media/fvs_top_field_behavior.png?v=20260825",
  ];
  const fieldCard = (item, index) =>
    `<a class="public-field-card compact field-${index + 1}" href="contents/fvs_home.html?page=fields"><span class="field-mark" aria-hidden="true"><img src="${fieldIcons[index] || fieldIcons[0]}" alt="" width="64" height="64" decoding="async"></span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p><img class="field-photo" src="${fieldPhotos[index] || fieldPhotos[0]}" alt="" aria-hidden="true" width="1280" height="720" loading="lazy" decoding="async"></a>`;
  document.querySelectorAll("[data-fields-home]").forEach((container) => {
    const limit = Number(container.dataset.limit) || 0;
    const source = publicData.homeFields || [];
    const fields = limit ? source.slice(0, limit) : source;
    container.innerHTML = fields.map(fieldCard).join("");
  });
  const setMenuState = (header, isOpen) => {
    if (!header) return;
    header.classList.toggle("menu-open", isOpen);
    const menuButton = header.querySelector("[data-menu-button]");
    menuButton?.setAttribute("aria-expanded", String(isOpen));
    menuButton?.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
  };

  document.querySelectorAll("[data-menu-button]").forEach((button) => {
    button.addEventListener("click", () => {
      const header = button.closest(".site-header");
      setMenuState(header, !header?.classList.contains("menu-open"));
    });
  });
  document.querySelectorAll(".global-nav a").forEach((anchor) => {
    anchor.addEventListener("click", () => setMenuState(anchor.closest(".site-header"), false));
  });
  // Escapeで閉じたあとは、開閉ボタンへフォーカスを戻す。
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const header = document.querySelector(".site-header.menu-open");
    if (!header) return;
    setMenuState(header, false);
    header.querySelector("[data-menu-button]")?.focus();
  });

  // DOM調整後の実際の節順を基準に、表示中の節とページ内ナビを一致させる。
  requestAnimationFrame(() => {
    const pageNav = activeView ? document.querySelector(`#${activeView} .page-nav`) : null;
    if (!pageNav) return;
    const nav = pageNav.querySelector(".page-nav-inner");
    let currentLink = null;
    let scheduled = false;
    const highlight = () => {
      scheduled = false;
      const entries = [...pageNav.querySelectorAll('a[href^="#"]')]
        .map((link) => ({ link, target: document.querySelector(link.getAttribute("href")) }))
        .filter((entry) => entry.target);
      if (!entries.length) return;
      const scrollPaddingTop = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const threshold = pageNav.getBoundingClientRect().bottom + scrollPaddingTop + 22;
      const passed = entries.filter(({ target }) => target.getBoundingClientRect().top <= threshold);
      const atTop = window.scrollY <= 1;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = atTop ? entries[0] : atBottom ? entries.at(-1) : passed.at(-1) || entries[0];
      if (!current || current.link === currentLink) return;
      currentLink = current.link;
      entries.forEach(({ link }) => link.toggleAttribute("aria-current", link === currentLink));
      if (nav) {
        const left = currentLink.offsetLeft - (nav.clientWidth - currentLink.offsetWidth) / 2;
        nav.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      }
    };
    const schedule = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(highlight);
    };
    highlight();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();
