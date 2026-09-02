/**
 * rezona_journal.js — カラオケレゾナ 鈴森駅前店スタッフブログの描画。
 * 読み込み元: contents/rezona_staff.html。
 * 依存: rezona_journal_data.js、shared/util.js。
 * 役割: 最新記事、アーカイブ、記事詳細、前後記事リンクを生成する。
 */
(() => {
  "use strict";

  if (!window.REZONA_JOURNAL_POSTS?.length) console.warn("[rezona-journal] 記事データが空です");
  const posts = [...(window.REZONA_JOURNAL_POSTS || [])].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  const escapeHtml = window.ECHO_AGAIN_UTIL?.escapeHtml;
  if (!escapeHtml) {
    console.warn("[rezona-journal] 共通ユーティリティが読み込まれていません");
    return;
  }
  const esc = escapeHtml;
  const articleUrl = (post) => `contents/rezona_staff.html?post=${encodeURIComponent(post.id)}`;
  const postVisuals = {
    "drink-bar-summer": "media/rezona_home_menu_drinks.webp?v=20260825",
    "same-song-at-night": "media/rezona_blog_same_song_night.webp?v=20260825",
    "rezona-kun-challenge": "media/rezona_blog_rezona_kun_challenge.webp?v=20260825",
    "rezona-kun-arrived": "media/rezona_blog_rezona_kun_arrived.webp?v=20260825",
    "nachiko-song-campaign": "media/rezona_blog_nachiko_song_campaign.webp?v=20260825",
    "rezona-kun-quiz-answer": "media/rezona_campaign_rezona_kun_debut.webp?v=20260825",
    "summer-vacation": "media/rezona_blog_summer_vacation.webp?v=20260825",
    "reception-posters": "media/rezona_blog_reception_posters.webp?v=20260825",
    "pilot-installation": "media/rezona_blog_pilot_installation.webp?v=20260825",
    "spring-menu": "media/rezona_blog_spring_menu.webp?v=20260825",
    "golden-week": "media/rezona_blog_golden_week.webp?v=20260825",
    "rainy-season": "media/rezona_blog_rainy_season.webp?v=20260825",
    "charger-rental": "media/rezona_blog_charger_rental.webp?v=20260825",
    "blog-start": "media/rezona_blog_start_reception.webp?v=20260825",
  };
  const postVisual = (post) =>
    postVisuals[post.id] || "media/rezona_photo_store_exterior.webp?v=20260825";
  const categoryClass = (category) => {
    const classes = {
      店舗のこと: "store",
      お知らせ: "notice",
      キャンペーン: "campaign",
      ごあいさつ: "greeting",
    };
    return classes[category] || "default";
  };

  document.body.classList.add("staff-blog-page");

  const menuButton = document.querySelector("[data-menu-button]");
  const globalNav = document.querySelector("[data-nav]");
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    globalNav?.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  });

  const requestedPost = new URLSearchParams(location.search).get("post") || "";
  const pageMain = document.querySelector("#main");
  if (requestedPost && pageMain) {
    document.body.classList.add("staff-blog-entry-page");
    pageMain.className = "";
    pageMain.innerHTML = '<div class="container blog-layout" data-blog-article></div>';
  }

  if (pageMain) {
    pageMain.insertAdjacentHTML(
      "afterbegin",
      `<section class="staff-blog-hero page-hero" aria-labelledby="staff-blog-title">
        <div class="container">
          <p class="eyebrow">STAFF BLOG</p>
          <h1 id="staff-blog-title">スタッフブログ</h1>
          <p>店舗での出来事やキャンペーン情報を、スタッフがお届けします。</p>
        </div>
      </section>`,
    );
  }

  const indexRoot = document.querySelector("[data-blog-index]");
  if (indexRoot) {
    const indexPosts = posts.filter((post) => !post.hiddenFromIndex);
    const dateText = (post) => post.date.replaceAll("-", ".");
    const excerpt = (post) => esc(post.body[0] || "");
    const featuredCard = (post) => `
      <article class="staff-blog-card staff-featured-card ui-card ui-card-media" data-category="${esc(post.category)}">
        <a href="${articleUrl(post)}">
          <img src="${postVisual(post)}" width="640" height="360" alt="" loading="lazy">
          <div>
            <span class="staff-category staff-category-${categoryClass(post.category)}">${esc(post.category)}</span>
            <time datetime="${post.date}">${dateText(post)}</time>
            <h2>${esc(post.title)}</h2>
            <p class="excerpt">${excerpt(post)}</p>
            <span class="staff-read-link">記事を読む <b class="ui-link-arrow" aria-hidden="true"></b></span>
          </div>
        </a>
      </article>`;
    const archiveRow = (post) => `
      <li data-category="${esc(post.category)}">
        <a class="staff-blog-row staff-archive-row ui-list-row" href="${articleUrl(post)}">
          <img src="${postVisual(post)}" width="144" height="96" alt="" loading="lazy">
          <time datetime="${post.date}">${dateText(post)}</time>
          <span>${esc(post.title)}</span>
          <span class="staff-category staff-category-${categoryClass(post.category)}">${esc(post.category)}</span>
          <b class="ui-row-arrow" aria-hidden="true"></b>
        </a>
      </li>`;
    const featuredPosts = indexPosts.slice(0, 3);
    const archivePosts = indexPosts.slice(3);
    indexRoot.innerHTML = `
      <section class="staff-blog-layout staff-index">
        <section class="staff-featured">
          <div class="staff-index-heading"><h2><img src="media/rezona_icon_staff_latest.png?v=20260825" width="34" height="34" alt="" loading="lazy">新着記事</h2></div>
          <div class="staff-blog-new-grid staff-featured-grid">${featuredPosts.map(featuredCard).join("")}</div>
        </section>
        <aside class="staff-blog-sidebar staff-sidebar" aria-label="ブログ補助情報">
          <section class="staff-sidebar-section staff-campaign-pickup">
            <div class="staff-index-heading"><h2><img src="media/rezona_icon_nav_campaign.png?v=20260825" width="34" height="34" alt="">キャンペーン</h2></div>
            <div class="staff-sidebar-card">
              <a class="staff-campaign-item" href="contents/rezona_home.html?page=rezona_cmp_20260805"><img src="media/rezona_campaign_rezona_kun_debut.webp?v=20260825" width="1672" height="941" alt="レゾナくん デビューキャンペーン" loading="lazy"><span>レゾナくん デビューキャンペーン</span></a>
              <a class="staff-campaign-item" href="contents/rezona_home.html?page=rezona_cmp_20260801"><img src="media/shared_banner_campaign_song_release.webp?v=20260825" width="1672" height="941" alt="楽曲歌唱キャンペーン" loading="lazy"><span>楽曲歌唱キャンペーン</span></a>
              <a class="staff-campaign-item" href="contents/rezona_home.html?page=rezona_cmp_20260725"><img src="media/rezona_home_campaign_group_discount.jpg?v=20260825" width="1200" height="675" alt="みんなで歌おう！グループ割" loading="lazy"><span>みんなで歌おう！グループ割</span></a>
            </div>
          </section>
        </aside>
        <section class="staff-blog-archive staff-archive">
          <div class="staff-index-heading"><h2><img src="media/rezona_icon_staff_archive.png?v=20260825" width="34" height="34" alt="" loading="lazy">過去の記事</h2></div>
          <ul class="staff-archive-list ui-card ui-list">${archivePosts.map(archiveRow).join("")}</ul>
        </section>
      </section>`;
  }

  const articleRoot = document.querySelector("[data-blog-article]");
  if (!articleRoot) return;

  const post = posts.find((item) => item.id === requestedPost);
  if (!post) {
    articleRoot.innerHTML =
      '<section class="error-state"><h1>記事が見つかりません</h1><p>指定された記事は存在しません。</p><a class="button" href="contents/rezona_staff.html">記事一覧へ戻る</a></section>';
    return;
  }

  document.title = `${post.title}｜カラオケレゾナ 鈴森駅前店 スタッフブログ`;
  const description = post.body[0].slice(0, 110);
  const descriptionMeta = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const canonical = document.querySelector('link[rel="canonical"]');
  if (descriptionMeta) descriptionMeta.content = description;
  if (ogTitle) ogTitle.content = post.title;
  if (canonical) canonical.href = articleUrl(post);

  const visiblePosts = posts.filter((item) => !item.hiddenFromIndex);
  const currentIndex = visiblePosts.indexOf(post);
  const previous = currentIndex >= 0 ? visiblePosts[currentIndex + 1] || null : null;
  const next = currentIndex >= 0 ? visiblePosts[currentIndex - 1] || null : null;
  const paragraphs = post.body.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("");
  const visual = postVisual(post);
  const postsById = new Map(posts.map((item) => [item.id, item]));
  const relatedPosts = (post.relatedPostIds || [])
    .map((id) => postsById.get(id))
    .filter(Boolean)
    .filter((item) => item.id !== post.id)
    .slice(0, 3);
  const relatedCard = (item) => {
    const itemVisual = postVisual(item);
    return `<a class="staff-blog-related-card ui-card" href="${articleUrl(item)}">
      ${itemVisual ? `<img src="${itemVisual}" width="640" height="360" alt="" loading="lazy">` : ""}
      <div><time datetime="${item.date}">${item.date.replaceAll("-", ".")}</time><h3>${esc(item.title)}</h3><span class="staff-category staff-category-${categoryClass(item.category)}">${esc(item.category)}</span><b class="ui-link-arrow" aria-hidden="true"></b></div>
    </a>`;
  };
  articleRoot.innerHTML = `
    <nav class="staff-blog-breadcrumb breadcrumb" aria-label="パンくず"><a href="contents/rezona_staff.html">ブログトップ</a><span aria-hidden="true">›</span><span>${esc(post.title)}</span></nav>
    <article class="staff-blog-entry-card blog-article">
      <header><time datetime="${post.date}">${post.date.replaceAll("-", ".")}</time><h1>${esc(post.title)}</h1></header>
      ${visual ? `<figure class="blog-article-visual"><img src="${visual}" width="1200" height="675" alt="${esc(post.imageAlt || "")}" loading="eager" data-zoomable data-zoom-caption="${esc(post.imageAlt || post.title)}"></figure>` : ""}
      <div class="blog-body">${paragraphs}</div>
      ${post.author ? `<p class="entry-sign"><strong>${esc(post.author)}</strong></p>` : ""}
      <nav class="entry-pager" aria-label="記事間の移動">
        ${previous ? `<a class="pager-previous" href="${articleUrl(previous)}"><span>← 前の記事</span><strong>${esc(previous.title)}</strong></a>` : "<span></span>"}
        ${next ? `<a class="pager-next" href="${articleUrl(next)}"><span>次の記事 →</span><strong>${esc(next.title)}</strong></a>` : "<span></span>"}
      </nav>
    </article>
    ${relatedPosts.length ? `<section class="staff-blog-related" aria-labelledby="staff-blog-related-title"><h2 id="staff-blog-related-title">関連記事</h2><div class="staff-blog-related-grid">${relatedPosts.map(relatedCard).join("")}</div></section>` : ""}`;
})();
