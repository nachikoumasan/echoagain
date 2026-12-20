/**
 * nao_main.js — 奈緒ブログ（after.html）の描画と画面遷移。
 * 読み込み元: after.html。
 * 依存: nao_articles.js、shared/util.js。
 * 役割: 記事一覧・記事詳細のルーティング、写真モーダル、サイドバー検索を制御する。
 */
"use strict";
(() => {
  if (!window.BLOG_ARTICLES?.length) console.warn("[blog] 記事データが空です");
  const articles = [...(window.BLOG_ARTICLES || [])].sort((a, b) =>
    `${b.date}T${b.time}`.localeCompare(`${a.date}T${a.time}`),
  );
  const utility = window.ECHO_AGAIN_UTIL || {};
  if (!utility.escapeHtml || !utility.formatDate) {
    console.warn("[blog] 共通ユーティリティが読み込まれていません");
    return;
  }
  const escapeHtml = utility.escapeHtml;
  const fmt = utility.formatDate;
  const searchHit = (value) => window.SHARED_WEB_SEARCH?.hit(value) === true;
  const href = (a) => `after.html#/entry/${a.id}`;
  const listHref = (key, value, page = 1) => {
    const searchParams = new URLSearchParams();
    if (key && value) searchParams.set(key, value);
    if (page > 1) searchParams.set("page", String(page));
    const queryString = searchParams.toString();
    return `after.html${queryString ? `?${queryString}` : ""}`;
  };
  const iconPaths = {
    home: `<path d="m3 11 9-8 9 8v9H6v-9m4 9v-6h4v6"/>`,
    list: `<path d="M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1"/>`,
    category: `<path d="M3 5h7l2 3h9v11H3z"/>`,
    archive: `<path d="M4 8h16v12H4zM3 4h18v4H3zm6 8h6"/>`,
    clock: `<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
    calendar: `<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M7 3v4m10-4v4M3 10h18"/>`,
    profile: `<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>`,
    prev: `<path d="m15 5-7 7 7 7"/>`,
    next: `<path d="m9 5 7 7-7 7"/>`,
    zoom: `<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M10.5 7v7m-3.5-3.5h7"/>`,
    search: `<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>`,
    menu: `<path d="M4 7h16M4 12h16M4 17h16"/>`,
    chevronDown: `<path d="m6 9 6 6 6-6"/>`,
  };
  const icon = (name) =>
    `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${iconPaths[name] || ""}</svg>`;
  const image = (a) => `media/${a.image.includes(".") ? a.image : `${a.image}.webp`}?v=20260825`;
  const header = () =>
    `<a class="skip" href="#main">本文へ移動</a><header class="site-head"><div class="header-visual"><img src="media/blog_header_blog.webp?v=20260825" width="1600" height="400" alt="夕方の部屋に置いたカメラと写真"><a class="logo" href="after.html"><b>日々の置き場所</b><span>写真と、忘れたくないこと。</span></a></div></header>`;
  const footer = () =>
    `<footer class="site-footer"><p class="fiction-note"><span class="fiction-line">このWebサイトの内容は考察コンテンツのために作られたフィクションであり、</span><span class="fiction-line">実在の人物・団体とは一切関係がありません。</span></p></footer>`;
  const sideGroup = (className, iconName, title, listHtml) =>
    `<details class="side-group${className ? ` ${className}` : ""}" open><summary><h2>${icon(iconName)}${title}<span class="side-chevron" aria-hidden="true">${icon("chevronDown")}</span></h2></summary><ul>${listHtml}</ul></details>`;
  const sidebar = () => {
    const cats = [...new Set(articles.map((a) => a.category))],
      months = [...new Set(articles.map((a) => a.date.slice(0, 7)))];
    const recentList = articles
      .slice(0, 5)
      .map(
        (a) =>
          `<li><a href="${href(a)}"><span>${escapeHtml(a.title)}</span><time>${fmt(a.date)}</time></a></li>`,
      )
      .join("");
    const catList = cats
      .map(
        (c) =>
          `<li><a class="side-stat" href="${listHref("category", c)}"><span>${escapeHtml(c)}</span><small>（${articles.filter((a) => a.category === c).length}）</small></a></li>`,
      )
      .join("");
    const monthList = months
      .map((m) => {
        const [y, mo] = m.split("-");
        return `<li><a class="side-stat" href="${listHref("month", m)}"><span>${y}年${Number(mo)}月</span><small>（${articles.filter((a) => a.date.startsWith(m)).length}）</small></a></li>`;
      })
      .join("");
    return [
      `<aside class="sidebar"><section class="profile"><h2>${icon("profile")}プロフィール</h2>`,
      '<img src="media/blog_profile.webp?v=20260825" width="600" height="600" alt="明るい窓辺の黄色い花とコンパクトカメラ">',
      "<div><b>奈緒</b></div><p>音楽と散歩と、たまに出かけた場所のこと。写真を整理しながら、思い出したことを書いています。</p></section>",
      `<section class="google-search"><h2>${icon("search")}ウェブ検索</h2>`,
      '<form class="google-search-box" role="search"><label class="sr-only" for="google-q">ウェブ検索</label>',
      '<input id="google-q" type="search" autocomplete="off" placeholder="ウェブ検索">',
      /* iOSのSafari/Chromeは、実在するリンクへの直接のタップ以外から開く新規タブを
         ポップアップとしてブロックする（window.open も、JSが合成した <a> のクリックも同じ）。
         そのため検索ボタン自体を <a target="_blank"> にし、href は入力のたびに更新する。 */
      '<a class="web-search-submit" href="contents/websearch_search.html" target="_blank" rel="noopener noreferrer" role="button">検索</a></form>',
      '<p class="web-search-message" role="status" hidden></p></section>',
      sideGroup("recent", "clock", "最近の記事", recentList),
      sideGroup("", "category", "カテゴリー", catList),
      sideGroup("", "archive", "月別", monthList),
      "</aside>",
    ].join("");
  };
  const photo = (a, detail = false) =>
    detail
      ? `<button class="photo-open" data-photo="${a.id}" aria-label="画像を拡大：${escapeHtml(a.title)}"><img src="${image(a)}" width="1448" height="1086" alt="${escapeHtml(a.imageAlt)}"><span class="zoom-hint" aria-hidden="true">${icon("zoom")}</span></button>`
      : `<a class="post-photo" href="${href(a)}"><img src="${image(a)}" width="1448" height="1086" alt="${escapeHtml(a.imageAlt)}" loading="lazy"></a>`;
  const articlePhoto = (a) =>
    a.image ? `<figure class="inline-photo">${photo(a, true)}</figure>` : "";
  const BOLD_TERMS = ["カラオケ", "鈴森", "レゾナ"];
  const boldTerms = (html) =>
    BOLD_TERMS.reduce((text, term) => text.split(term).join(`<strong>${term}</strong>`), html);
  const articleBody = (a) => a.body.map((p) => `<p>${boldTerms(escapeHtml(p))}</p>`).join("");
  const card = (a) =>
    [
      `<article class="post${a.image ? " has-photo" : ""}${a.excerpt.length ? "" : " is-empty"}">`,
      `<header><h2><a href="${href(a)}">${escapeHtml(a.title)}</a></h2>`,
      `<p class="meta"><span>${icon("calendar")}<time datetime="${a.date}T${a.time}">${fmt(a.date)}</time></span>`,
      `<span>${icon("clock")}${a.time}</span><span>${escapeHtml(a.category)}</span></p></header>`,
      a.image ? `<figure class="list-photo">${photo(a)}</figure>` : "",
      `<div class="excerpt${a.excerpt.length ? "" : " empty-excerpt"}"${a.excerpt.length ? "" : ' aria-label="本文はありません"'}>`,
      a.excerpt.length ? `<p>${boldTerms(escapeHtml(a.excerpt.join("\n\n")))}</p>` : "",
      `</div><a class="read-more" href="${href(a)}">続きを読む <span>→</span></a></article>`,
    ].join("");
  const adSection = () =>
    `<section class="ad-section" aria-label="広告"><h2>広告</h2>
      <button class="ad-card" type="button" data-ad-open aria-haspopup="dialog" aria-controls="ad-modal">
        <img src="media/blog_ad_tommorow_again_dawn.png" width="1672" height="941" alt="ニューシングル Tommorow Again リリース広告">
      </button></section>`;
  const modal = () =>
    `<dialog id="photo-modal" aria-labelledby="modal-title"><div class="modal-box"><button class="close" type="button" aria-label="画像を閉じる"><span aria-hidden="true">×</span></button><h2 id="modal-title">写真を拡大</h2><div class="modal-content"></div></div></dialog>`;
  const adModal = () => `
    <dialog id="ad-modal" class="ad-modal" aria-labelledby="ad-title">
      <div class="ad-release ad-splash after-music">
        <button class="ad-close" type="button" data-ad-close aria-label="広告を閉じる">×</button>
        <h2 id="ad-title" class="sr-only">Nachiko 楽曲リリース</h2>
        <img class="after-music-banner" src="media/blog_ad_tommorow_again_dawn.png" width="1672" height="941" alt="Tommorow Again — NEW DIGITAL SINGLE, OUT NOW">
        <section class="after-music-tracks" aria-label="楽曲を聴く">
          <div class="after-music-track after-music-new">
            <h3>Tommorow Again</h3>
            <audio controls controlslist="nodownload" preload="none" src="media/after_tommorow_again_full.mp3" aria-label="Tommorow Againを再生">お使いのブラウザは音声再生に対応していません。</audio>
          </div>
          <h3 class="after-music-previous">過去の楽曲</h3>
          <div class="after-music-track">
            <h4>One More Song</h4>
            <audio controls controlslist="nodownload" preload="none" src="media/after_one_more_song_full.mp3" aria-label="One More Songを再生">お使いのブラウザは音声再生に対応していません。</audio>
          </div>
          <div class="after-music-track">
            <h4>Sing With Me</h4>
            <audio controls controlslist="nodownload" preload="none" src="media/after_sing_with_me_full.mp3" aria-label="Sing With Meを再生">お使いのブラウザは音声再生に対応していません。</audio>
          </div>
        </section>
      </div>
    </dialog>`;
  const shell = (content) =>
    `${header()}<main id="main" tabindex="-1"><div class="wrap layout">${content}${sidebar().replace("</aside>", `${adSection()}</aside>`)}</div></main>${footer()}${modal()}${adModal()}`;
  const pageNav = (page, total, key, value) =>
    total > 1
      ? `<nav class="page-nav" aria-label="ページ送り">${page > 1 ? `<a class="page-prev" href="${listHref(key, value, page - 1)}">${icon("prev")}前のページ</a>` : "<span></span>"}<div>${Array.from(
          { length: total },
          (_, i) => i + 1,
        )
          .map((n) =>
            n === page
              ? `<strong aria-current="page">${n}</strong>`
              : `<a href="${listHref(key, value, n)}">${n}</a>`,
          )
          .join(
            "",
          )}</div>${page < total ? `<a class="page-next" href="${listHref(key, value, page + 1)}">次のページ${icon("next")}</a>` : "<span></span>"}</nav>`
      : "";
  const entryDirectionLink = (direction, article) => {
    if (!article) return "";
    const isPrevious = direction === "prev";
    const copy = `<span><small>${isPrevious ? "前の記事" : "次の記事"}</small><b>${escapeHtml(article.title)}</b></span>`;
    const arrow = `<span class="nav-arrow">${icon(direction)}</span>`;
    return `<a class="${isPrevious ? "prev-post" : "next-post"}" href="${href(article)}">${isPrevious ? `${arrow}${copy}` : `${copy}${arrow}`}</a>`;
  };
  const entryNav = (previous, next) =>
    `<nav class="entry-nav" aria-label="前後の記事">${entryDirectionLink("prev", previous)}${entryDirectionLink("next", next)}</nav>`;
  const bindSidebarSearch = () => {
    const searchForm = document.querySelector(".google-search-box"),
      searchInput = document.querySelector("#google-q"),
      searchButton = document.querySelector(".web-search-submit"),
      searchMessage = document.querySelector(".web-search-message");
    const searchHref = () =>
      `contents/websearch_search.html?q=${encodeURIComponent(searchInput.value.trim())}`;
    /* 表示するメッセージは2種類。
       broad: 正解語の一部だけを入れた場合（レゾナ／カラオケレゾナ／鈴森駅 など）。
       none : どれにも当てはまらない場合。 */
    const MESSAGES = {
      broad: "検索結果が多すぎます。",
      none: "該当する検索結果はありません。",
    };
    const showMessage = (kind) => {
      if (!searchMessage) return;
      if (!kind) {
        searchMessage.hidden = true;
        return;
      }
      searchMessage.textContent = MESSAGES[kind] || MESSAGES.none;
      searchMessage.classList.toggle("is-broad", kind === "broad");
      searchMessage.hidden = false;
    };
    const missKind = (value) =>
      window.SHARED_WEB_SEARCH?.isTooBroad?.(value) ? "broad" : "none";
    /* 入力のたびに href を実際の検索URLへ更新しておく。
       こうしておくと、検索ボタンのタップは「リンクを押した」操作になり、
       iOSでも新規タブが開ける。 */
    const updateHref = () => {
      if (searchButton) searchButton.href = searchHref();
    };
    searchInput?.addEventListener("input", () => {
      updateHref();
      showMessage(null);
    });
    updateHref();
    searchButton?.addEventListener("click", (ev) => {
      if (searchHit(searchInput.value)) {
        showMessage(null);
        return;
      }
      ev.preventDefault();
      showMessage(missKind(searchInput.value));
    });
    window.ECHO_AGAIN_UTIL?.preventComposingEnter?.(searchInput);
    /* Enterでも検索ボタンと同じく別タブで開く。実在するリンク（検索ボタン）の
       クリックとして発火させることで、可能な環境では新規タブが開く。
       iOSはリンクの直接タップ以外からの新規タブを止めるため、その場合は
       ブロックされる。取りこぼしを避けるため、開けなかったときは同じタブで遷移する。 */
    searchForm?.addEventListener("submit", (ev) => {
      ev.preventDefault();
      if (!searchHit(searchInput.value)) {
        showMessage(missKind(searchInput.value));
        return;
      }
      showMessage(null);
      const href = searchHref();
      if (searchButton) searchButton.href = href;
      // 戻り値がnullなら新規タブがブロックされたということなので、同じタブで開く。
      const opened = window.open(href, "_blank");
      if (opened) {
        try {
          opened.opener = null;
        } catch (error) {
          /* 参照を切れない環境ではそのままにする。 */
        }
        return;
      }
      location.href = href;
    });
  };
  const bindPhotoDialog = () => {
    const dialog = document.querySelector("#photo-modal");
    let opener = null;
    const close = () => dialog?.close();
    document.querySelectorAll("[data-photo]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const article = articles.find((item) => item.id === btn.dataset.photo);
        opener = btn;
        dialog.querySelector(".modal-content").innerHTML =
          `<div class="modal-photo"><img src="${image(article)}" alt="${escapeHtml(article.imageAlt)}"></div>`;
        document.body.classList.add("locked");
        dialog.showModal();
        dialog.querySelector(".close").focus();
      }),
    );
    dialog?.querySelector(".close").addEventListener("click", close);
    dialog?.addEventListener("click", (ev) => {
      if (ev.target === dialog) close();
    });
    dialog?.addEventListener("cancel", (ev) => {
      ev.preventDefault();
      close();
    });
    dialog?.addEventListener("close", () => {
      document.body.classList.remove("locked");
      opener?.focus();
    });
    dialog?.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" || ev.key === "Esc") {
        ev.preventDefault();
        close();
        return;
      }
      if (ev.key !== "Tab") return;
      const focusableElements = [...dialog.querySelectorAll("button,[href]")].filter(
        (element) => !element.disabled,
      );
      if (!focusableElements.length) return;
      const first = focusableElements[0],
        last = focusableElements[focusableElements.length - 1];
      if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      }
    });
  };
  const collapseSideGroups = () => {
    if (!window.matchMedia("(max-width: 800px)").matches) return;
    document.querySelectorAll(".side-group").forEach((details) => details.removeAttribute("open"));
  };
  const bind = () => {
    bindSidebarSearch();
    bindPhotoDialog();
    collapseSideGroups();
  };
  const renderHome = () => {
    const searchParams = new URLSearchParams(location.search),
      category = searchParams.get("category"),
      month = searchParams.get("month"),
      key = category ? "category" : month ? "month" : "",
      value = category || month || "";
    const filtered = category
      ? articles.filter((a) => a.category === category)
      : month && /^\d{4}-\d{2}$/.test(month)
        ? articles.filter((a) => a.date.startsWith(month))
        : articles;
    const requested = Number(searchParams.get("page")) || 1,
      total = Math.max(1, Math.ceil(filtered.length / 5)),
      page = Math.min(Math.max(requested, 1), total),
      items = filtered.slice((page - 1) * 5, page * 5);
    const heading = category
      ? `カテゴリー「${escapeHtml(category)}」`
      : month
        ? `${escapeHtml(month.slice(0, 4))}年${Number(month.slice(5))}月の記事`
        : "最近の記事";
    document.querySelector("#app").innerHTML = shell(
      `<section class="content"><div class="section-title"><h1>${heading}</h1><span>${filtered.length}件</span></div>${items.map(card).join("")}${pageNav(page, total, key, value)}</section>`,
    );
    bind();
  };
  const renderArticle = (id) => {
    const article = articles.find((item) => item.id === id);
    if (!article) {
      location.replace("after.html");
      return;
    }
    const oldest = [...articles].reverse(),
      articleIndex = oldest.findIndex((item) => item.id === article.id),
      prev = oldest[articleIndex - 1],
      next = oldest[articleIndex + 1];
    document.title = `${article.title}｜日々の置き場所`;
    document.querySelector("#app").innerHTML = shell(
      `<article class="entry${article.body.length ? "" : " is-empty"}">
        <nav class="breadcrumbs"><a href="after.html">トップ</a><span>›</span><span>${escapeHtml(article.title)}</span></nav>
        <header>
          <h1>${escapeHtml(article.title)}</h1>
          <p class="meta"><span>${icon("calendar")}<time datetime="${article.date}T${article.time}">${fmt(article.date)}</time></span><span>${icon("clock")}${article.time}</span><span>${escapeHtml(article.category)}</span></p>
        </header>
        <div class="body${article.body.length ? "" : " empty-body"}"${article.body.length ? "" : ' aria-label="本文はありません"'}>${articleBody(article)}</div>
        ${articlePhoto(article)}
        ${entryNav(prev, next)}
      </article>`,
    );
    bind();
  };
  const route = () => {
    const openAd = document.querySelector("#ad-modal[open]");
    if (openAd) {
      openAd.querySelectorAll("audio").forEach((audio) => audio.pause());
      openAd.close();
      document.body.classList.remove("locked");
    }
    const match = location.hash.match(/^#\/entry\/(\d{2})$/);
    if (match) {
      renderArticle(match[1]);
      window.scrollTo(0, 0);
      return;
    }
    // 本文へ移動（スキップリンク）。まだ描画されていない場合があるので、
    // 描画の有無を確かめてから focus する。ここで return すると初回読み込み時に
    // 画面が真っ白になる。
    if (location.hash === "#main") {
      if (!document.querySelector("#main")) {
        document.title = "日々の置き場所";
        renderHome();
      }
      document.querySelector("#main")?.focus();
      return;
    }
    document.title = "日々の置き場所";
    renderHome();
  };
  const updateAdScrollHint = (dialog) => {
    const hint = dialog.querySelector("[data-ad-scroll-hint]");
    if (!hint) return;
    const scrollable = dialog.scrollHeight > dialog.clientHeight + 4;
    const atBottom = dialog.scrollTop + dialog.clientHeight >= dialog.scrollHeight - 4;
    hint.classList.toggle("is-hidden", !scrollable || atBottom);
  };
  let adOpener = null;
  document.addEventListener("click", (ev) => {
    const open = ev.target.closest?.("[data-ad-open]"),
      close = ev.target.closest?.("[data-ad-close]"),
      dialog = document.querySelector("#ad-modal");
    if (open && dialog) {
      adOpener = open;
      document.body.classList.add("locked");
      dialog.showModal();
      dialog.querySelectorAll('audio[preload="none"]').forEach((audio) => {
        audio.preload = "metadata";
        audio.load();
      });
      dialog.querySelector(".ad-close")?.focus();
      updateAdScrollHint(dialog);
      dialog.onscroll = () => updateAdScrollHint(dialog);
      return;
    }
    if (close && dialog) {
      dialog.close();
      return;
    }
    if (ev.target === dialog) dialog.close();
  });
  document.addEventListener(
    "play",
    (ev) => {
      if (!ev.target.matches?.("#ad-modal audio")) return;
      document.querySelectorAll("#ad-modal audio").forEach((audio) => {
        if (audio !== ev.target) audio.pause();
      });
    },
    true,
  );
  document.addEventListener(
    "close",
    (ev) => {
      if (ev.target.id !== "ad-modal") return;
      ev.target.querySelectorAll("audio").forEach((audio) => audio.pause());
      document.body.classList.remove("locked");
      adOpener?.focus();
    },
    true,
  );
  window.addEventListener("hashchange", route);
  route();
})();
